# DSH 3D 建模插件

在 DeepSeek Harness 的原生对话里做机械零件建模：AI 先澄清需求、写工程规格，再直接写 `build123d` 代码，插件只负责编译、校验、出图和 3D 预览。

新建会话时选择 **3D 建模** 预设即可，普通会话不受影响。

![规格草图](docs/spec-sketch.svg)

*阶段一：规格锁定后立刻生成的示意图（`spec-drawing.svg`），尺寸、孔系、标题栏都来自 `part.spec.md`。*

![模型工程图](docs/model-drawing.svg)

*阶段二：模型生成后由真实几何投影的工程图（`drawing.svg`），含尺寸线、孔系标注与标题栏。*

> **关于界面截图**：这两张图是插件真实产出的 SVG 图纸，不是效果图。本仓库没有 GUI 截图——插件运行在你的本机 DSH 里，抓图需要浏览器控制能力，这里没有。想补界面截图，可以在 DSH 里打开一个 3D 建模会话，把“规格/模型”标签的截图放进 `docs/` 并替换上面的图。

## 它解决什么

| 常见做法 | 这个插件的做法 |
| --- | --- |
| 让模型一次性输出“规格 + 代码 + 讲解” | 分三轮：提问 → 规格 → 代码，每轮只交付一件事 |
| 规格靠聊天记录，写完代码才发现理解错了 | 规格落成 `part.spec.md`，并立即生成示意三视图供确认 |
| 代码由插件二次调用 LLM 生成，容易跑偏或截断 | 模型自己写 `part.py`，插件只编译 |
| 所有会话共用工作区根目录的 `part.py` | 一个会话一个目录 `model3d/<session-id>/` |
| 找不到 build123d 用法就去翻别的会话代码 | 内置运行时技能 `model3d-modeling` |

## 工作流

```
新建会话 → 选「3D 建模」预设
        │
        ├─ 轮 1  澄清：最多 2 个关键问题，不写文件
        ├─ 轮 2  规格：写 part.spec.md  →  规格页立刻出现示意图
        └─ 轮 3  代码：写 part.py（≤150 行）→ model3d_build
                                              │
                        编译 → 校验 → STL/STEP → 三视图 → 模型页
```

`model3d_build` 会检查 `part.spec.md` 是否存在，规格没写就直接拒绝，因此代码不可能先于规格产生。

## 产物

```text
<workspace>/model3d/<session-id>/
├─ part.py              模型自己写（build123d，最终实体 = part）
├─ part.spec.md         模型自己写（工程规格）
├─ part.stl / part.step / part.json
├─ drawing.svg          模型生成后：真实几何三视图
├─ spec-drawing.svg     规格锁定后：按规格推定的示意图
└─ .model3d/
   ├─ spec.md、state.json
   └─ runs/<run-id>/    每次编译的完整记录
```

## 提供的接口

**给模型**

| 类型 | 名称 | 作用 |
| --- | --- | --- |
| Tool | `model3d_build` | 读取会话目录的 `part.py` → 编译运行 → 校验 → 导出 STL/STEP + 三视图。要求 `part.spec.md` 已存在 |
| Skill | `model3d-modeling` | build123d API 速查、坐标约定、典型结构、常见陷阱、规格格式 |
| Prompt | `model3d-workflow` | 三轮工作流 + 输出预算 |
| Variable | `model3d_dir` | 会话建模目录的绝对路径 |

**给界面**

| Slot | id | 内容 |
| --- | --- | --- |
| `conversation.view` | `model3d-spec` | 图纸 + `part.spec.md` 渲染 |
| `conversation.view` | `model3d-model` | WebGL STL 预览（旋转/缩放/线框/等轴测/前视/俯视）+ 下载 |
| `conversation.session.header.utilities` | `model3d-session-type` | 标记会话类型，使普通会话隐藏上述标签 |

**HTTP**（同源）

| 方法 | 路径 |
| --- | --- |
| GET | `/api/model3d/status` |
| GET | `/api/model3d/presets` |
| GET | `/api/model3d/session-state?sessionId=` |
| GET | `/api/model3d/spec-drawing?sessionId=` |
| GET | `/api/model3d/session-files/<sessionId>/<file>` |

## 安装

### 从 GitHub

```text
plugin_manager install_bundle target=github:<owner>/dsh-model3d-studio
```

或完整 URL：

```text
plugin_manager install_bundle target=https://github.com/<owner>/dsh-model3d-studio
```

### 从 npm（如果已发布）

```text
plugin_manager install_bundle target=dsh-model3d-studio@1.0.0
```

### 本地开发

```text
plugin_manager install_bundle target=/absolute/path/to/dsh-model3d-studio
```

安装后**重启一次 DSH**（预设合成与 Host 代码在启动时挂载），刷新页面，新建会话时选 **3D 建模**。

## 环境要求

- 可用的 `pnpm`（`plugin_manager` 依赖）
- Python 3.10+ 与 `build123d`（建议 0.13+）
- Linux 需要 `libGL.so.1`：`sudo apt-get install -y libgl1 libegl1`

推荐把虚拟环境放在工作区，插件会自动探测：

```bash
python3 -m venv .model3d-venv
.model3d-venv/bin/pip install build123d
```

探测顺序：配置 `pythonPath` → `DSH_MODEL3D_PYTHON` → `<workspace>/.model3d-venv/bin/python` → 当前目录 `.model3d-venv` → `python3`。

## 配置

覆盖 bundle patch 里的 row 配置即可：

```yaml
- id: model3d-studio
  name: dsh-model3d-studio
  config:
    pythonPath: /path/to/python
    ldLibraryPath: /path/to/libgl
    workDir: /path/to/workspace
    timeoutMs: 180000
```

## 开发

```bash
node --check index.js
node --check preset.js
node --check client.js
python3 -m py_compile runner.py specdraw.py

# 单独出图
python3 specdraw.py <spec-dir> <out.svg>
```

改了代码后：`plugin_manager` 禁用再启用 bundle 可热更新 Client 半；`preset.js` 与 Host 改动需重启 DSH。

## 安全边界

生成的脚本只允许导入 `build123d` 与 `math`；禁止导出函数、文件写入、网络、子进程、动态执行与反射。执行使用独立目录与超时。这是纵深防御，不是强沙箱——只对可信的本地模型使用。

## License

MIT
