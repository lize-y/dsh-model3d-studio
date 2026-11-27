/**
 * 3D modeling plugin — Host half.
 *
 * Same-origin API behind the Spec / Model conversation views:
 *   GET  /api/model3d/status                     environment + preset probe
 *   GET  /api/model3d/presets                    agent preset roster
 *   GET  /api/model3d/session-state?sessionId=   spec text, drawing, model meta
 *   GET  /api/model3d/spec-drawing?sessionId=    schematic sheet from part.spec.md
 *   GET  /api/model3d/session-files/<session>/<file>
 *
 * The agent writes part.py itself; this module only screens, executes it in a
 * resource-limited subprocess, and exports STL/STEP plus the three-view sheet.
 */
import { spawn } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { existsSync } from 'node:fs'
import {
  access,
  copyFile,
  mkdir,
  readFile,
  readdir,
  rename,
  rm,
  stat,
  writeFile,
} from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const ROUTE = '/api/model3d'
const SESSION_FILES = {
  'part.stl': 'model/stl',
  'part.step': 'application/step',
  'part.py': 'text/plain; charset=utf-8',
  'part.json': 'application/json; charset=utf-8',
  'drawing.svg': 'image/svg+xml',
  'drawing-front.svg': 'image/svg+xml',
  'drawing-top.svg': 'image/svg+xml',
  'drawing-right.svg': 'image/svg+xml',
}
const DRAWING_FILES = ['drawing.svg']

export const inject = ['webServer']

export const MODEL3D_SYSTEM = `## 3D 建模工作区

这是两阶段工作流：先把需求整理成工程规格，再写代码建模。不要在需求还没定时就开始设计 Python。

### 阶段 1 需求澄清（禁止写代码）

- 先读出用户已经给出的尺寸，只问仍然缺失、且会改变几何或装配的关键项；每轮最多 2 个问题。
- 能用工程默认值处理的细节直接写进规格的"假设"，不要追问。
- 本阶段禁止：写 part.py、写 part.spec.md、调用 model3d_build。只做文字回复和提问。
- 当总体尺寸、关键特征、材料/工艺都能定了，或用户明确说"直接做 / 按推荐"，进入阶段 2。

### 阶段 2 锁定规格

- 把规格写成 {{model3d_dir}}/part.spec.md，用 Markdown：标题、总体尺寸、几何特征（每项一行，含尺寸与位置）、材料、工艺、公差、表面、假设、制图备注。保持精炼，总长 1200 字以内，不要写 JSON。
- 回复用户一段简短摘要：总体尺寸 + 关键特征 + 主要假设，并说明"规格已锁定，可以看规格页的示意三视图，接着开始建模"。规格页会在这一步就画出草图（不依赖代码）。
- 用户此时若要改，先改 part.spec.md 再继续，不要带着旧规格写代码。

### 阶段 3 写代码并编译

- 一次性写完整的 part.py：参数化、毫米、注释只保留参数行与关键步骤，控制在 150 行以内，最终实体赋给变量 part。
- 写完立即调用 model3d_build。它只负责编译运行该目录下的 part.py、校验几何、导出 STL/STEP 并刷新"模型"标签页。
- 失败时按错误信息修改 part.py 再编译，最多 3 次。不要伪造成功结果。
- 成功后回报：模型已生成、三视图在"规格"标签、STL 在"模型"标签、文件在会话目录。

### 输出预算（重要）

- 一次回复只交付一件事：这一轮只写 part.spec.md，下一轮只写 part.py，再下一轮只编译。不要在同一轮里既写规格又写代码。
- 正文控制在 100 字以内。代码已经写在文件里，不要在回复中再粘贴一遍，也不要逐步讲解实现。
- 写 part.py 时直接给出最终版本，不要先写骨架再补；避免"先看看能不能跑"的半成品。

### 硬性约束

- 只导入 build123d 与 math；不要调用导出函数（export_stl / export_step / export_gltf / export_brep），不要写文件、联网，不要用 exec / eval / open / subprocess / __import__。
- 需要 build123d 用法、坐标约定或常见陷阱时，加载 model3d-modeling 技能（skill 工具）。
- 不要为了找示例去读其他会话目录里的 part.py / part.json，那是别的零件，不是参考模板。
`

class HttpError extends Error {
  constructor(status, code, message) {
    super(message)
    this.status = status
    this.code = code
  }
}

function log(ctx, level, error) {
  const logger = ctx.logger
  if (logger && typeof logger[level] === 'function') logger[level](error)
}

function sendJson(res, status, value) {
  const body = JSON.stringify(value)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(body),
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  })
  res.end(body)
}

function clip(value, max) {
  const text = typeof value === 'string' ? value : String(value ?? '')
  return text.length > max ? `${text.slice(0, max)}\n…` : text
}

function findLastJson(text) {
  const lines = String(text).trim().split(/\r?\n/).filter(Boolean)
  for (let i = lines.length - 1; i >= 0; i -= 1) {
    const line = lines[i].trim()
    if (!line.startsWith('{')) continue
    try {
      return JSON.parse(line)
    } catch {
      // keep scanning
    }
  }
  return undefined
}

function newId() {
  return `${new Date().toISOString().replace(/[-:]/g, '').replace(/\..+$/, '')}-${randomBytes(3).toString('hex')}`
}

export function normalizeSpec(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  const spec = { ...value }
  if (!spec.units) spec.units = 'mm'
  if (!spec.title && typeof spec.name === 'string') spec.title = spec.name
  return spec
}

function listOfStrings(value, maxItems, maxLength) {
  if (!Array.isArray(value)) return []
  return value
    .map((item) => (typeof item === 'string' ? item : item && typeof item === 'object' ? JSON.stringify(item) : String(item ?? '')))
    .map((item) => clip(item.trim(), maxLength))
    .filter(Boolean)
    .slice(0, maxItems)
}

function parseOverall(value, length, width, height) {
  const numbers = (input) => {
    if (Array.isArray(input)) return input.map(Number).filter(Number.isFinite)
    if (typeof input === 'number' && Number.isFinite(input)) return [input]
    if (typeof input !== 'string') return []
    return (input.match(/[-+]?\d+(?:\.\d+)?/g) || []).map(Number).filter(Number.isFinite)
  }
  if (value && typeof value === 'object' && !Array.isArray(value)) return value
  const triple = numbers(value)
  const size = {
    length: Number.isFinite(Number(length)) ? Number(length) : triple[0],
    width: Number.isFinite(Number(width)) ? Number(width) : triple[1],
    height: Number.isFinite(Number(height)) ? Number(height) : triple[2],
  }
  if (size.length === undefined && size.width === undefined && size.height === undefined) return undefined
  return size
}

function parseFeatures(value) {
  if (!Array.isArray(value)) return []
  return value
    .slice(0, 20)
    .map((item) => {
      if (typeof item === 'string') {
        const text = item.trim()
        const split = text.split(/[：:]/, 2)
        if (split.length === 2 && split[0].trim().length <= 40) {
          return { name: clip(split[0].trim(), 80), description: clip(split.slice(1).join(':').trim(), 600) }
        }
        return { name: clip(text, 120) }
      }
      if (item && typeof item === 'object') {
        return {
          name: clip(item.name ?? item.label ?? '', 120),
          description: clip(item.description ?? item.detail ?? '', 600),
          ...(item.kind ? { kind: clip(item.kind, 40) } : {}),
          ...(item.dimensions ? { dimensions: item.dimensions } : {}),
          ...(item.position ? { position: clip(item.position, 300) } : {}),
        }
      }
      return null
    })
    .filter(Boolean)
}

/**
 * Build a canonical spec from the compact flat tool arguments.
 *
 * A flat `title` / `summary` / `overall` / `features` form keeps the model's
 * tool-call JSON shallow, which prevents the malformed, over-long nested
 * arguments that deep object graphs produce. A legacy nested `spec` object
 * remains accepted for compatibility.
 */
function safeModel(selection) {
  if (!selection || typeof selection !== 'object') return undefined
  if (typeof selection.provider !== 'string' || typeof selection.model !== 'string') {
    return undefined
  }
  return { provider: selection.provider, model: selection.model }
}

export function resolveWorkRoot(ctx, config) {
  const base =
    (typeof config.workDir === 'string' && config.workDir.trim()) ||
    ctx.get('workingDirectory')?.defaultDirectory ||
    process.env.DSH_WORKSPACE ||
    process.cwd()
  return path.resolve(base, 'model3d-studio')
}

export function resolvePython(ctx, config, root) {
  if (typeof config.pythonPath === 'string' && config.pythonPath.trim()) {
    return config.pythonPath.trim()
  }
  if (process.env.DSH_MODEL3D_PYTHON) return process.env.DSH_MODEL3D_PYTHON
  const candidates = [
    path.join(root, '..', '.model3d-venv', 'bin', 'python'),
    path.join(process.cwd(), '.model3d-venv', 'bin', 'python'),
  ]
  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate
  }
  return 'python3'
}

function libraryPath(root, config) {
  const parts = []
  if (typeof config.ldLibraryPath === 'string' && config.ldLibraryPath.trim()) {
    parts.push(config.ldLibraryPath.trim())
  }
  const candidates = [
    path.join(root, '..', '.model3d-libs', 'usr', 'lib', 'x86_64-linux-gnu'),
    path.join(process.cwd(), '.model3d-libs', 'usr', 'lib', 'x86_64-linux-gnu'),
    '/usr/lib/x86_64-linux-gnu',
    '/usr/lib',
  ]
  for (const candidate of candidates) {
    if (existsSync(candidate)) parts.push(candidate)
  }
  if (process.env.LD_LIBRARY_PATH) parts.push(process.env.LD_LIBRARY_PATH)
  return [...new Set(parts)].join(path.delimiter)
}

function subprocessEnv(root, workDir, runDir, config) {
  const cache = path.join(runDir, '.cache')
  return {
    PATH: process.env.PATH ?? '/usr/local/bin:/usr/bin:/bin',
    HOME: runDir,
    TMPDIR: cache,
    XDG_CACHE_HOME: cache,
    JOBLIB_TEMP_FOLDER: cache,
    JOBLIB_MULTIPROCESSING: '0',
    MPLBACKEND: 'Agg',
    MPLCONFIGDIR: cache,
    NUMBA_CACHE_DIR: cache,
    PYTHONDONTWRITEBYTECODE: '1',
    PYTHONUNBUFFERED: '1',
    PYTHONNOUSERSITE: '1',
    OMP_NUM_THREADS: '1',
    OPENBLAS_NUM_THREADS: '1',
    MKL_NUM_THREADS: '1',
    LD_LIBRARY_PATH: libraryPath(root, config),
  }
}

function runProcess(command, args, options = {}) {
  return new Promise((resolve) => {
    const child = spawn(command, args, {
      cwd: options.cwd,
      env: options.env,
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    let stdout = ''
    let stderr = ''
    let settled = false
    const timer = setTimeout(() => {
      if (settled) return
      settled = true
      child.kill('SIGKILL')
      resolve({
        code: -1,
        stdout,
        stderr: `${stderr}\nProcess timed out after ${options.timeoutMs ?? 120000} ms`,
        timedOut: true,
      })
    }, options.timeoutMs ?? 120000)
    child.stdout.on('data', (chunk) => {
      stdout += chunk.toString('utf8')
      if (stdout.length > 400_000) stdout = stdout.slice(-400_000)
    })
    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString('utf8')
      if (stderr.length > 200_000) stderr = stderr.slice(-200_000)
    })
    child.on('error', (error) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      resolve({ code: -1, stdout, stderr: `${stderr}\n${error.message}`, spawnError: true })
    })
    child.on('close', (code) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      resolve({ code: code ?? -1, stdout, stderr })
    })
  })
}

async function dirExists(target) {
  try {
    return (await stat(target)).isDirectory()
  } catch {
    return false
  }
}

async function readMeta(runDir) {
  try {
    return JSON.parse(await readFile(path.join(runDir, 'meta.json'), 'utf8'))
  } catch {
    return undefined
  }
}

function validateGeneratedCode(code) {
  if (!code || typeof code !== 'string') return '模型没有返回 Python 代码'
  if (code.length > 60_000) return '生成的代码过长'
  if (!/build123d/.test(code)) return '生成的代码没有使用 build123d'
  if (!/(?:^|\n)\s*part\s*=|as\s+part\b/.test(code)) {
    return '生成的代码没有把最终实体赋值给 part'
  }
  if (/\b(?:open|exec|eval|compile|__import__|input)\s*\(/.test(code)) {
    return '生成的代码包含不允许的动态执行或文件操作'
  }
  const imports = [...code.matchAll(/^\s*(?:from\s+([\w.]+)\s+import|import\s+([\w.]+))/gm)]
  for (const match of imports) {
    const name = match[1] ?? match[2] ?? ''
    if (!name.startsWith('build123d') && name !== 'math') {
      return `生成的代码引入了不允许的模块：${name}`
    }
  }
  if (/\b(?:export_stl|export_step|export_gltf|export_brep|write_text|write_bytes|subprocess|socket|requests)\b/.test(code)) {
    return '生成的代码包含导出、写文件或联网操作'
  }
  if (/__[a-zA-Z]+__/.test(code)) return '生成的代码包含不允许的反射访问'
  return undefined
}

function sessionDirectory(ctx, sessionId) {
  if (typeof sessionId !== 'string' || sessionId.length === 0) return undefined
  const session = ctx.get('sessions')?.get(sessionId)
  if (!session) return undefined
  return ctx.get('workingDirectory')?.get(session)
}

export function drawingUrls(sessionId) {
  const base = `${ROUTE}/session-files/${encodeURIComponent(sessionId)}`
  return {
    front: `${base}/drawing-front.svg`,
    top: `${base}/drawing-top.svg`,
    right: `${base}/drawing-right.svg`,
    sheet: `${base}/drawing.svg`,
  }
}

/**
 * Per-session modeling directory: one conversation owns one folder under
 * `<workspace>/model3d/<session-id>/`, so a new session never inherits a
 * previous session's part.py.
 */
export function sessionWorkDir(cwd, sessionId) {
  return path.join(cwd, 'model3d', sessionId)
}

function sessionModelDirectory(cwd, sessionId) {
  return path.join(sessionWorkDir(cwd, sessionId), '.model3d')
}

/**
 * Resolve the directory a session reads its model from, tolerating the older
 * shared-workspace layout where files lived directly in the workspace root.
 */
async function resolveSessionDir(cwd, sessionId) {
  const dir = sessionWorkDir(cwd, sessionId)
  for (const file of ['part.stl', 'part.py', 'part.spec.md']) {
    try {
      await access(path.join(dir, file))
      return { dir, legacy: false }
    } catch {
      // Keep checking this session's own folder first.
    }
  }
  try {
    await access(path.join(cwd, 'part.stl'))
    return { dir: cwd, legacy: true }
  } catch {
    return { dir, legacy: false }
  }
}

const SPEC_FILE_NAMES = ['part.spec.md', 'part.md', 'SPEC.md']

async function readSessionSpecText(cwd, modelDir) {
  const candidates = [...SPEC_FILE_NAMES.map((name) => path.join(cwd, name)), path.join(modelDir, 'spec.md')]
  for (const candidate of candidates) {
    try {
      const text = await readFile(candidate, 'utf8')
      const trimmed = text.trim()
      if (trimmed) return { text: clip(trimmed, 20000), file: candidate }
    } catch {
      // Try the next candidate.
    }
  }
  return undefined
}

/**
 * Compile a build123d script the agent wrote itself, export STL/STEP, and
 * publish the result to the Session's Spec/Model tabs.
 *
 * The agent owns the code: it writes `part.py` with its normal file tools, so
 * no second model call, no long tool argument, and no token budget shared with
 * the main answer. This function only runs and packages the geometry.
 */
export async function compileSessionModel(ctx, config, root, python, baseCwd, sessionId, scriptPath) {
  const dir = sessionWorkDir(baseCwd, sessionId)
  const modelDir = sessionModelDirectory(baseCwd, sessionId)
  await mkdir(dir, { recursive: true })
  const source = scriptPath ? path.resolve(dir, scriptPath) : path.join(dir, 'part.py')
  let code
  try {
    code = await readFile(source, 'utf8')
  } catch {
    // A part.py written at the workspace root by an older layout is adopted
    // into this session's own folder instead of being silently reused.
    if (!scriptPath) {
      try {
        const strayPath = path.join(baseCwd, 'part.py')
        const stray = await readFile(strayPath, 'utf8')
        await writeFile(source, stray, 'utf8')
        code = stray
        // Move, don't copy: the workspace root must not keep a part.py that a
        // later session could mistake for its own model.
        await rm(strayPath, { force: true }).catch(() => {})
      } catch {
        throw new HttpError(400, 'script-missing', '当前会话目录里没有 build123d 脚本，请先写 part.py')
      }
    } else {
      throw new HttpError(400, 'script-missing', '当前会话目录里没有 build123d 脚本，请先写 part.py')
    }
  }
  const invalid = validateGeneratedCode(code)
  if (invalid) throw new HttpError(422, 'invalid-model-script', invalid)

  const id = newId()
  const runDir = path.join(modelDir, 'runs', id)
  await mkdir(path.join(runDir, '.cache'), { recursive: true })
  const codePath = path.join(runDir, 'generated.py')
  await writeFile(codePath, `${code.trim()}\n`, 'utf8')

  const result = await runProcess(python, [path.join(HERE, 'runner.py'), codePath, dir], {
    cwd: runDir,
    env: subprocessEnv(root, root, runDir, config),
    timeoutMs: config.timeoutMs ?? 180000,
  })
  const json = findLastJson(result.stdout)
  if (result.code !== 0 || !json?.ok) {
    throw new HttpError(
      422,
      'model-build-failed',
      clip(json?.error ?? result.stderr ?? result.stdout ?? 'build123d 执行失败', 6000),
    )
  }

  const meta = json.meta ?? (await readMeta(runDir))
  const specText = await readSessionSpecText(dir, modelDir)
  const titleFromSpec = specText?.text
    .split(/\r?\n/)
    .map((line) => line.replace(/^#+\s*/, '').trim())
    .find((line) => line.length > 0)
  const title = clip(titleFromSpec ?? '3D 模型', 160)
  const createdAt = Date.now()
  const stlUrl = `${ROUTE}/session-files/${encodeURIComponent(sessionId)}/part.stl`
  const stepUrl = `${ROUTE}/session-files/${encodeURIComponent(sessionId)}/part.step`
  const codeUrl = `${ROUTE}/session-files/${encodeURIComponent(sessionId)}/part.py`
  await mkdir(modelDir, { recursive: true })
  const views = []
  for (const file of DRAWING_FILES) {
    try {
      await copyFile(path.join(runDir, file), path.join(modelDir, file))
      views.push(file === 'drawing.svg' ? 'sheet' : file.replace('drawing-', '').replace('.svg', ''))
    } catch {
      // This view did not render; skip it.
    }
  }

  const record = {
    id,
    title,
    specText: specText?.text ?? '',
    code,
    meta,
    stlUrl,
    stepUrl,
    codeUrl,
    views,
    createdAt,
  }
  await copyFile(path.join(runDir, 'model.stl'), path.join(modelDir, 'part.stl'))
  await copyFile(path.join(runDir, 'model.step'), path.join(modelDir, 'part.step'))
  await writeFile(path.join(modelDir, 'part.py'), `${code.trim()}\n`, 'utf8')
  await writeFile(path.join(modelDir, 'part.json'), JSON.stringify(record, null, 2), 'utf8')
  await writeFile(path.join(modelDir, 'state.json'), JSON.stringify(record, null, 2), 'utf8')
  if (specText) await writeFile(path.join(modelDir, 'spec.md'), specText.text, 'utf8')

  await copyFile(path.join(runDir, 'model.stl'), path.join(dir, 'part.stl'))
  await copyFile(path.join(runDir, 'model.step'), path.join(dir, 'part.step'))
  await writeFile(path.join(dir, 'part.json'), JSON.stringify(record, null, 2), 'utf8')

  return {
    ok: true,
    sessionId,
    id,
    title,
    specText: record.specText,
    views,
    code,
    meta,
    stlUrl,
    stepUrl,
    codeUrl,
    attempts: 1,
  }
}

export function apply(ctx, config = {}) {
  const root = resolveWorkRoot(ctx, config)
  const python = resolvePython(ctx, config, root)
  let environment

  async function inspectEnvironment() {
    if (environment) return environment
    environment = (async () => {
      const workDirExists = await dirExists(root)
      if (!workDirExists) await mkdir(root, { recursive: true })
      const pythonExists = python.includes(path.sep) ? existsSync(python) : true
      if (!pythonExists) {
        return {
          ok: false,
          python,
          message: `找不到 Python 解释器：${python}`,
          hint: '在插件配置中设置 pythonPath，并安装 build123d。',
        }
      }
      const check = await runProcess(
        python,
        ['-c', 'import sys, json, build123d; print(json.dumps({"python": sys.version.split()[0], "build123d": getattr(build123d, "__version__", "unknown")}))'],
        {
          cwd: root,
          env: subprocessEnv(root, root, root, config),
          timeoutMs: 30000,
        },
      )
      const info = findLastJson(check.stdout)
      if (check.code !== 0 || !info) {
        return {
          ok: false,
          python,
          message: 'Python 环境无法导入 build123d。',
          detail: clip(check.stderr || check.stdout, 3000),
          hint: '安装 build123d 并确保 libGL 可用；可通过 pythonPath 与 ldLibraryPath 配置。',
        }
      }
      return {
        ok: true,
        python,
        pythonVersion: info.python,
        build123d: info.build123d,
        workDir: root,
      }
    })()
    return environment
  }

  async function handleStatus(req, res) {
    const env = await inspectEnvironment()
    const selection = safeModel(ctx.get('agentDefaultModel')?.currentSelection())
    sendJson(res, 200, {
      ...env,
      model: selection ?? null,
      workDir: root,
      sessionsDir: path.join(root, 'model3d'),
    })
  }

  async function handlePresets(req, res) {
    if (req.method !== 'GET') throw new HttpError(405, 'method-not-allowed', '仅支持 GET')
    const service = ctx.get('agentPresets')
    if (!service) throw new HttpError(503, 'preset-unavailable', '当前 Harness 没有 Agent 预设服务')
    sendJson(res, 200, { presets: await service.list() })
  }

  async function handleSpecDrawing(req, res) {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      throw new HttpError(405, 'method-not-allowed', '仅支持 GET')
    }
    const url = new URL(req.url ?? '/', 'http://x')
    const sessionId = url.searchParams.get('sessionId') ?? ''
    const baseCwd = sessionDirectory(ctx, sessionId)
    if (!baseCwd) throw new HttpError(404, 'session-unavailable', '当前会话目录不可用')
    const dir = sessionWorkDir(baseCwd, sessionId)
    const target = path.join(dir, 'spec-drawing.svg')
    try {
      await access(target)
    } catch {
      const rendered = await runProcess(
        python,
        [path.join(HERE, 'specdraw.py'), dir, target],
        { cwd: dir, env: subprocessEnv(root, root, dir, config), timeoutMs: 30000 },
      )
      if (rendered.code !== 0) {
        throw new HttpError(404, 'no-spec', '还没有可绘制的工程规格')
      }
    }
    const info = await stat(target)
    const headers = {
      'content-type': 'image/svg+xml',
      'content-length': info.size,
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
    }
    res.writeHead(200, headers)
    if (req.method === 'HEAD') {
      res.end()
      return
    }
    const { createReadStream } = await import('node:fs')
    createReadStream(target).pipe(res)
  }

  async function handleSessionState(req, res) {
    if (req.method !== 'GET') throw new HttpError(405, 'method-not-allowed', '仅支持 GET')
    const url = new URL(req.url ?? '/', 'http://x')
    const sessionId = url.searchParams.get('sessionId') ?? ''
    const baseCwd = sessionDirectory(ctx, sessionId)
    if (!baseCwd) throw new HttpError(404, 'session-unavailable', '当前会话目录不可用')
    const resolved = await resolveSessionDir(baseCwd, sessionId)
    const cwd = resolved.dir
    const modelDir = resolved.legacy ? path.join(cwd, '.model3d') : sessionModelDirectory(baseCwd, sessionId)
    let spec = null
    let state = null
    let specText = null
    try {
      spec = normalizeSpec(JSON.parse(await readFile(path.join(modelDir, 'spec.json'), 'utf8')))
    } catch {
      // No saved specification yet.
    }
    try {
      state = JSON.parse(await readFile(path.join(modelDir, 'state.json'), 'utf8'))
    } catch {
      // No generated model yet.
    }
    if (state && typeof state === 'object' && typeof state.specText === 'string' && state.specText.trim()) {
      specText = state.specText
    }
    if (!specText) {
      const found = await readSessionSpecText(cwd, modelDir)
      if (found) specText = found.text
    }
    let model = null
    if (state && typeof state === 'object') {
      try {
        await access(path.join(modelDir, 'part.stl'))
        model = {
          ...state,
          spec: state.spec ?? spec,
          stlUrl: `${ROUTE}/session-files/${encodeURIComponent(sessionId)}/part.stl`,
          stepUrl: `${ROUTE}/session-files/${encodeURIComponent(sessionId)}/part.step`,
          codeUrl: `${ROUTE}/session-files/${encodeURIComponent(sessionId)}/part.py`,
        }
      } catch {
        model = null
      }
    }
    sendJson(res, 200, {
      ok: true,
      sessionId,
      path: cwd,
      sessionDir: sessionWorkDir(baseCwd, sessionId),
      legacyLayout: resolved.legacy,
      spec: spec ?? state?.spec ?? null,
      specText,
      drawings: model ? drawingUrls(sessionId) : null,
      specDrawingUrl: specText
        ? `${ROUTE}/spec-drawing?sessionId=${encodeURIComponent(sessionId)}`
        : null,
      model,
      hasSpec: Boolean(spec ?? state?.spec),
      hasModel: Boolean(model),
    })
  }

  async function handleSessionFiles(req, res, rest) {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      throw new HttpError(405, 'method-not-allowed', '仅支持 GET')
    }
    const [rawSession, rawFile] = rest.split('/').filter(Boolean).map((part) => decodeURIComponent(part))
    if (!rawSession || !rawFile || !SESSION_FILES[rawFile]) {
      throw new HttpError(404, 'not-found', '文件不存在')
    }
    const baseCwd = sessionDirectory(ctx, rawSession)
    if (!baseCwd) throw new HttpError(404, 'session-unavailable', '当前会话目录不可用')
    const resolved = await resolveSessionDir(baseCwd, rawSession)
    const modelDir = resolved.legacy ? path.join(resolved.dir, '.model3d') : sessionModelDirectory(baseCwd, rawSession)
    const inModelDir = path.join(modelDir, rawFile)
    let target = inModelDir
    try {
      await access(inModelDir)
    } catch {
      target = path.join(resolved.dir, rawFile)
    }
    let info
    try {
      info = await stat(target)
    } catch {
      throw new HttpError(404, 'not-found', '文件不存在')
    }
    if (!info.isFile()) throw new HttpError(404, 'not-found', '文件不存在')
    const url = new URL(req.url ?? '/', 'http://x')
    const download = url.searchParams.get('download') === '1'
    const headers = {
      'content-type': SESSION_FILES[rawFile],
      'content-length': info.size,
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      'content-disposition': `${download ? 'attachment' : 'inline'}; filename="${rawFile}"`,
    }
    res.writeHead(200, headers)
    if (req.method === 'HEAD') {
      res.end()
      return
    }
    const { createReadStream } = await import('node:fs')
    createReadStream(target).pipe(res)
  }

  async function handle(req, res) {
    try {
      const url = new URL(req.url ?? '/', 'http://x')
      if (!url.pathname.startsWith(ROUTE)) {
        throw new HttpError(404, 'not-found', '未知接口')
      }
      const rest = url.pathname.slice(ROUTE.length).replace(/^\/+/, '')
      if (rest === '' || rest === 'status') return await handleStatus(req, res)
      if (rest === 'presets') return await handlePresets(req, res)
      if (rest === 'session-state') return await handleSessionState(req, res)
      if (rest === 'spec-drawing') return await handleSpecDrawing(req, res)
      if (rest.startsWith('session-files/')) return await handleSessionFiles(req, res, rest.slice('session-files/'.length))
      throw new HttpError(404, 'not-found', '未知接口')
    } catch (error) {
      const status = error instanceof HttpError ? error.status : 500
      const code = error instanceof HttpError ? error.code : 'internal-error'
      const message = error instanceof Error ? error.message : String(error)
      if (status >= 500) log(ctx, 'warn', error)
      if (!res.headersSent) {
        sendJson(res, status, { ok: false, code, error: message })
      } else {
        res.destroy()
      }
    }
  }

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'prefix',
        path: ROUTE,
        handler: handle,
      }),
    'model3d-studio: HTTP API',
  )

  void inspectEnvironment()
}
