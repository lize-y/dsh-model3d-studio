window.__ModuleLoader__.load({
  id: 'dsh-model3d-studio',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'model3d.studio'
    const LAST_PROJECT_KEY = 'model3d.lastProject'
    const UNTITLED_TITLE = '未命名建模会话'

    const zh = {
      panel: '3D 建模',
      title: '3D 建模',
      subtitle: 'AI 辅助工程建模',
      new: '新建',
      newHint: '新建一个建模会话',
      project: {
        defaultTitle: '未命名建模会话',
        loading: '正在加载建模会话…',
        sessions: '建模会话',
        new: '新建建模会话',
        add: '加入工作区',
        added: '已加入工作区',
        location: '位置',
        hasModel: '已生成模型',
        inWorkspace: '工作区',
        loadFailed: '加载建模会话失败：{error}',
        createFailed: '新建建模会话失败：{error}',
        created: '已新建建模会话',
        saveFailed: '会话保存失败，请检查工作区权限',
        workspaceAdded: '已加入工作区',
        workspaceFailed: '加入工作区失败：{error}',
        busy: '请等待当前操作完成',
        back: '返回建模',
        search: '搜索会话',
        filterLabel: '筛选建模会话',
        filterAll: '全部',
        filterModel: '已生成模型',
        filterWorkspace: '已加入工作区',
        noMatches: '没有匹配的会话',
        emptyModel: '还没有生成模型的会话',
        emptyWorkspace: '还没有加入工作区的会话',
        empty: '还没有建模会话',
        emptyHint: '新建一个会话，描述零件后开始建模。',
        noModel: '尚无模型',
        more: '会话操作',
        rename: '重命名',
        delete: '删除会话',
        deleteConfirm: '确定删除“{title}”吗？该会话的对话记录、part.py、STL、STEP 和模型历史都会被删除，且无法恢复。',
        cancel: '取消',
        save: '保存',
        renamed: '会话已重命名',
        deleted: '会话已删除',
        renameFailed: '重命名失败：{error}',
        deleteFailed: '删除失败：{error}',
      },
      phase: {
        chat: '需求澄清中',
        ready: '工程规格已锁定',
        build: '正在建模',
        done: '模型已生成',
        error: '生成失败',
      },
      env: {
        checking: '检查环境…',
        ready: 'build123d {version}',
        missing: '环境待配置',
        setup: 'Python / build123d 未就绪',
        setupBody: '需求访谈仍可使用；生成模型前请配置 Python 解释器。',
        noModel: '未配置模型',
      },
      chat: {
        kicker: 'REQUIREMENT INTAKE',
        title: '需求澄清',
        badge: 'AI 工程师',
        sub: '描述零件用途与关键尺寸，AI 会逐步澄清并生成模型。',
        placeholder: '描述你要建模的零件，例如：一个 100×60×20 mm 的安装支架，四角有 M5 沉头孔…',
        readyPlaceholder: '继续补充或修改规格，例如：把中心孔改成 Ø20…',
        send: '发送',
        hint: 'Enter 发送 · Shift+Enter 换行',
        thinking: '正在分析需求…',
        missing: '待确认',
        answerHint: '所有问题答完后一起提交',
        answerRequired: '请为每个问题选择一个选项',
        submitAnswers: '提交回答',
        answerSent: '已提交',
        finalize: '信息已足够，直接定稿并建模',
        finalizeInstruction: '信息已经足够，请停止追问，直接输出最终工程规格并开始建模。所有未决细节按你的工程推荐值写入 assumptions。',
      },
      stage: {
        requirements: '需求',
        spec: '规格',
        model: '模型',
      },
      greeting: '你好，我是你的机械设计工程师。告诉我你想做的零件、用途和大致尺寸，我会逐步追问关键细节，直到形成可直接建模的工程制图描述。',
      suggest: {
        flange: '设计一个 DN50 法兰，4 个螺栓孔',
        bracket: '做一个电机安装支架，承重 5 kg',
        gear: '建模一个 20 齿直齿轮，模数 2',
        enclosure: '设计一个 120×80×35 mm 的电子外壳',
      },
      generation: {
        title: '正在生成模型',
        step1: 'AI 正在编写 build123d 脚本',
        step2: '执行 Python 布尔运算与校验',
        step3: '导出 STL / STEP 并准备预览',
        failed: '模型生成失败',
        retry: '重试生成',
        retryHint: '会带着失败原因重新请求 AI 修正建模脚本。',
      },
      viewer: {
        emptyTitle: '模型将在这里出现',
        emptyBody: 'AI 锁定工程规格后，会自动编写 build123d 脚本并生成可旋转查看的 3D 模型。',
        hint: '拖动旋转 · 滚轮缩放 · 双击复位',
        iso: '等轴测',
        front: '前视',
        top: '俯视',
        reset: '复位视图',
        wireframe: '线框',
        loading: '正在加载模型…',
        loadFailed: '模型预览加载失败',
        label: '模型视图',
        sizeShort: '尺寸',
        volumeShort: '体积',
        triangles: '三角面',
        emptyTag: '自动生成 STL / STEP',
        stats: '尺寸 {size} mm · 体积 {volume} cm³ · {faces} 面',
        valid: '实体有效',
        invalid: '实体待检查',
      },
      drawing: {
        alt: '三视图工程图纸',
        altSpec: '规格草图三视图',
        caption: '三视图 · 第一角投影 · 单位 mm',
        captionSpec: '规格草图 · 按 part.spec.md 推定 · 单位 mm',
        note: '由模型自动生成的三视图（虚线为不可见轮廓）',
      },
      session: {
        spec: '规格',
        model: '模型',
        loading: '正在读取建模结果…',
        noSession: '当前没有可用会话',
        noSessionBody: '请先在左侧打开一个会话。',
        emptySpecTitle: '还没有工程规格',
        emptySpecBody: '在对话中描述零件，AI 会编写 part.spec.md 并把工程规格显示在这里。',
        emptyModelTitle: '还没有生成模型',
        emptyModelBody: '规格确认后，AI 会调用 model3d_build 生成可旋转查看的模型。',
        errorTitle: '无法读取建模数据',
        errorBody: '{error}',
        specHint: '让 AI 在 part.spec.md 里写工程规格，这里会显示尺寸、公差与备注。',
        notModelingTitle: '这不是 3D 建模会话',
        notModelingBody: '新建会话时选择“3D 建模”预设即可使用规格和模型标签。',
      },
      tab: {
        model: '3D 模型',
        spec: '工程规格',
        code: 'Python',
      },
      download: {
        stl: '下载 STL',
        step: '下载 STEP',
      },
      spec: {
        empty: '工程规格会在需求明确后生成。',
        draft: '规格草稿',
        title: '工程规格',
        features: '几何特征',
        overall: '总体尺寸',
        material: '材料',
        process: '工艺',
        tolerance: '公差',
        surface: '表面',
        units: '单位',
        assumptions: '建模假设',
        notes: '制图备注',
        drawing: '图号',
        scale: '比例',
        rebuild: '按此规格重新生成',
        copy: '复制规格 JSON',
        notSpecified: '未指定',
      },
      code: {
        empty: '模型生成后，这里会显示 AI 编写的 build123d 脚本。',
        title: 'build123d 脚本',
        copy: '复制代码',
        copied: '代码已复制',
        hint: '参数化脚本 · 单位 mm · 可下载 Python 文件',
      },
      message: {
        generated: '模型已生成：{title}。你可以在右侧旋转查看、下载 STL / STEP，或切换到 Python 查看完整建模脚本。',
        ready: '工程规格已经清晰，我正在按这份规格生成模型。',
        chatFailed: '需求分析失败：{error}',
        buildFailed: '生成失败：{error}',
      },
      toast: {
        newProject: '已新建空白项目',
        generated: '模型生成完成',
        copied: '已复制',
      },
      common: {
        retry: '重试',
        close: '关闭',
        settings: '环境详情',
      },
    }

    const en = {
      panel: '3D Studio',
      title: '3D Modeling',
      subtitle: 'AI-assisted engineering modeling',
      new: 'New',
      newHint: 'Start a new modeling session',
      project: {
        defaultTitle: 'Untitled modeling session',
        loading: 'Loading modeling session…',
        sessions: 'Modeling sessions',
        new: 'New modeling session',
        add: 'Add to workspace',
        added: 'In workspace',
        location: 'Location',
        hasModel: 'Model generated',
        inWorkspace: 'Workspace',
        loadFailed: 'Could not load modeling session: {error}',
        createFailed: 'Could not create modeling session: {error}',
        created: 'Modeling session created',
        saveFailed: 'Could not save this session. Check workspace permissions.',
        workspaceAdded: 'Added to workspace',
        workspaceFailed: 'Could not add to workspace: {error}',
        busy: 'Wait for the current operation to finish',
        back: 'Back to studio',
        search: 'Search sessions',
        filterLabel: 'Filter modeling sessions',
        filterAll: 'All',
        filterModel: 'With model',
        filterWorkspace: 'In workspace',
        noMatches: 'No matching sessions',
        emptyModel: 'No sessions with a generated model',
        emptyWorkspace: 'No sessions added to a workspace yet',
        empty: 'No modeling sessions yet',
        emptyHint: 'Create a session, describe a part, and start modeling.',
        noModel: 'No model yet',
        more: 'Session actions',
        rename: 'Rename',
        delete: 'Delete session',
        deleteConfirm: 'Delete “{title}”? Its conversation, part.py, STL, STEP, and model history will be removed permanently.',
        cancel: 'Cancel',
        save: 'Save',
        renamed: 'Session renamed',
        deleted: 'Session deleted',
        renameFailed: 'Rename failed: {error}',
        deleteFailed: 'Delete failed: {error}',
      },
      phase: {
        chat: 'Clarifying requirements',
        ready: 'Specification locked',
        build: 'Building model',
        done: 'Model ready',
        error: 'Generation failed',
      },
      env: {
        checking: 'Checking environment…',
        ready: 'build123d {version}',
        missing: 'Environment needs setup',
        setup: 'Python / build123d unavailable',
        setupBody: 'Requirement intake still works; configure Python before generating.',
        noModel: 'No model selected',
      },
      chat: {
        kicker: 'REQUIREMENT INTAKE',
        title: 'Requirements',
        badge: 'AI engineer',
        sub: 'Describe the part and its key dimensions; the AI will clarify details and build the model.',
        placeholder: 'Describe the part you need, e.g. a 100×60×20 mm mounting bracket with four M5 counterbores…',
        readyPlaceholder: 'Refine the locked specification, e.g. change the center hole to Ø20…',
        send: 'Send',
        hint: 'Enter to send · Shift+Enter for a new line',
        thinking: 'Analyzing requirements…',
        missing: 'Missing',
        answerHint: 'Answer every question, then submit together',
        answerRequired: 'Choose one option for each question',
        submitAnswers: 'Submit answers',
        answerSent: 'Submitted',
        finalize: 'Enough detail — finalize and build',
        finalizeInstruction: 'That is enough detail. Stop asking questions, output the final engineering specification, and start modeling. Put every unresolved detail into assumptions using your recommended engineering defaults.',
      },
      stage: {
        requirements: 'Requirements',
        spec: 'Specification',
        model: 'Model',
      },
      greeting: 'Hello — I am your mechanical design engineer. Tell me the part, its purpose, and rough dimensions. I will ask focused follow-up questions until we have a specification precise enough to model.',
      suggest: {
        flange: 'Design a DN50 flange with 4 bolt holes',
        bracket: 'Make a motor bracket rated for 5 kg',
        gear: 'Model a 20-tooth spur gear, module 2',
        enclosure: 'Design a 120×80×35 mm electronics enclosure',
      },
      generation: {
        title: 'Building the model',
        step1: 'AI is writing the build123d script',
        step2: 'Running Python booleans and validation',
        step3: 'Exporting STL / STEP for preview',
        failed: 'Model generation failed',
        retry: 'Retry generation',
        retryHint: 'The failure details are sent back to the AI to repair the script.',
      },
      viewer: {
        emptyTitle: 'Your model will appear here',
        emptyBody: 'Once the specification is locked, the AI writes build123d code and generates a rotatable 3D model automatically.',
        hint: 'Drag to orbit · scroll to zoom · double-click to reset',
        iso: 'Isometric',
        front: 'Front',
        top: 'Top',
        reset: 'Reset view',
        wireframe: 'Wireframe',
        loading: 'Loading model…',
        loadFailed: 'Could not load the model preview',
        label: 'Model view',
        sizeShort: 'Size',
        volumeShort: 'Volume',
        triangles: 'Triangles',
        emptyTag: 'STL / STEP generated automatically',
        stats: 'Size {size} mm · Volume {volume} cm³ · {faces} faces',
        valid: 'Valid solid',
        invalid: 'Needs review',
      },
      drawing: {
        alt: 'Three-view engineering drawing',
        altSpec: 'Specification schematic three views',
        caption: 'Three views · first-angle projection · mm',
        captionSpec: 'Spec sketch · derived from part.spec.md · mm',
        note: 'Three views generated from the model (dashed lines are hidden edges)',
      },
      session: {
        spec: 'Spec',
        model: 'Model',
        loading: 'Reading modeling result…',
        noSession: 'No active session',
        noSessionBody: 'Open a conversation first.',
        emptySpecTitle: 'No engineering specification yet',
        emptySpecBody: 'Describe the part in the conversation; the AI writes part.spec.md and its content appears here.',
        emptyModelTitle: 'No model generated yet',
        emptyModelBody: 'Once the specification is confirmed, the AI will call model3d_build to generate a model.',
        errorTitle: 'Could not read modeling data',
        errorBody: '{error}',
        specHint: 'Ask the AI to write the engineering specification in part.spec.md; dimensions, tolerances and notes appear here.',
        notModelingTitle: 'This is not a 3D modeling session',
        notModelingBody: 'Create a session with the 3D Modeling preset to use the Specification and Model tabs.',
      },
      tab: {
        model: '3D Model',
        spec: 'Specification',
        code: 'Python',
      },
      download: {
        stl: 'Download STL',
        step: 'Download STEP',
      },
      spec: {
        empty: 'A specification appears once requirements are clear.',
        draft: 'Specification draft',
        title: 'Specification',
        features: 'Features',
        overall: 'Overall size',
        material: 'Material',
        process: 'Process',
        tolerance: 'Tolerances',
        surface: 'Surface',
        units: 'Units',
        assumptions: 'Assumptions',
        notes: 'Drawing notes',
        drawing: 'Drawing no.',
        scale: 'Scale',
        rebuild: 'Rebuild from this specification',
        copy: 'Copy specification JSON',
        notSpecified: 'Not specified',
      },
      code: {
        empty: 'The build123d script written by the AI will appear here.',
        title: 'build123d script',
        copy: 'Copy code',
        copied: 'Code copied',
        hint: 'Parametric script · units mm · Python file available',
      },
      message: {
        generated: 'Model generated: {title}. Orbit the preview, download STL / STEP, or open the Python tab to inspect the complete script.',
        ready: 'The specification is clear. I am generating the model now.',
        chatFailed: 'Requirement analysis failed: {error}',
        buildFailed: 'Generation failed: {error}',
      },
      toast: {
        newProject: 'Started a blank project',
        generated: 'Model generated',
        copied: 'Copied',
      },
      common: {
        retry: 'Retry',
        close: 'Close',
        settings: 'Environment details',
      },
    }

    const CSS = `
.m3d-btn {
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 0 9px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 6px;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
}
.m3d-btn:hover { border-color: var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-2); }
.m3d-btn:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.m3d-btn.primary {
  background: var(--dsw-alias-brand-primary);
  border-color: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-label-primary-foreground);
}
.m3d-btn.primary:hover { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 88%, black); }
.m3d-btn.ghost { background: transparent; }
.m3d-btn.sm { height: 26px; padding: 0 8px; font-size: 11.5px; }
.m3d-btn:disabled { opacity: .45; cursor: not-allowed; }
.m3d-btn.danger {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 45%, var(--dsw-alias-border-l1));
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 6%, var(--dsw-alias-bg-base));
  color: var(--dsw-alias-state-error-primary);
}
.m3d-btn.danger:hover { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, var(--dsw-alias-bg-base)); }
.m3d-answer-actions .m3d-btn { flex: none; }
.m3d-option:focus-visible, .m3d-suggestion:focus-visible, .m3d-tab:focus-visible, .m3d-vbtn:focus-visible, .m3d-download:focus-visible, .m3d-send:focus-visible, .m3d-finalize:focus-visible, .m3d-code-btn:focus-visible, .m3d-project:focus-visible, .m3d-sfilter:focus-visible, .m3d-session-row:focus-visible, .m3d-back:focus-visible, .m3d-row-more:focus-visible, .m3d-row-menu-item:focus-visible, .m3d-modal-input:focus-visible, .m3d-btn.danger:focus-visible, .m3d-icon-btn:focus-visible, .m3d-detail-menu-item:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.m3d-session-view { position: relative; height: 100%; min-height: 0; overflow: hidden; background: var(--dsw-alias-bg-base); }
.m3d-session-stage { position: absolute; inset: 0; overflow: hidden; background: #14171a; }
.m3d-session-loading { height: 100%; display: flex; align-items: center; justify-content: center; gap: 8px; color: var(--dsw-alias-label-secondary); font-size: 12.5px; }
.m3d-doc-scroll { height: 100%; overflow: auto; padding: 24px; background: var(--dsw-alias-bg-base); }
.m3d-doc {
  width: min(820px, 100%);
  margin: 0 auto;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  padding: 22px 26px 26px;
}
.m3d-doc-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 12px;
  margin-bottom: 14px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
.m3d-doc-head svg { color: var(--dsw-alias-label-secondary); flex: none; }
.m3d-doc-head h1 { margin: 0; font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary); flex: 1; }
.m3d-doc-source { color: var(--dsw-alias-label-secondary); font-size: 10.5px; text-decoration: none; border: 1px solid var(--dsw-alias-border-l1); border-radius: 5px; padding: 1px 6px; }
.m3d-doc-source:hover { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l2); }
.m3d-drawing { margin: 0 0 18px; }
.m3d-drawing-view {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.m3d-drawing-view img {
  width: 100%;
  height: auto;
  display: block;
  background: #ffffff;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, .08);
}
.m3d-drawing-view figcaption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 10.5px;
  color: var(--dsw-alias-label-secondary);
}
.m3d-drawing-link { display: inline-flex; align-items: center; gap: 4px; color: var(--dsw-alias-label-secondary); text-decoration: none; border: 1px solid var(--dsw-alias-border-l1); border-radius: 5px; padding: 1px 6px; }
.m3d-drawing-link:hover { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l2); }
.m3d-doc-hint { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.6; }
.m3d-doc-body { display: flex; flex-direction: column; gap: 8px; color: var(--dsw-alias-label-primary); font-size: 12.5px; line-height: 1.7; }
.m3d-doc-body h1 { margin: 4px 0 2px; font-size: 18px; font-weight: 600; line-height: 1.35; }
.m3d-doc-body h2 { margin: 12px 0 2px; font-size: 14px; font-weight: 600; line-height: 1.4; }
.m3d-doc-body h3 { margin: 8px 0 0; font-size: 12.5px; font-weight: 600; color: var(--dsw-alias-label-secondary); }
.m3d-doc-body p { margin: 0; }
.m3d-doc-list { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 3px; color: var(--dsw-alias-label-secondary); }
.m3d-doc-list li { list-style: disc; }
.m3d-canvas { display: block; width: 100%; height: 100%; cursor: grab; touch-action: none; }
.m3d-canvas:active { cursor: grabbing; }
.m3d-grid-fade { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(circle at center, transparent 56%, rgba(0, 0, 0, .18) 100%); }
.m3d-view-toolbar {
  position: absolute;
  top: 12px;
  right: 12px;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: 7px;
  border: 1px solid rgba(255, 255, 255, .08);
  background: rgba(20, 23, 26, .92);
  backdrop-filter: blur(8px);
  box-shadow: 0 2px 10px rgba(0, 0, 0, .18);
}
.m3d-vbtn {
  height: 26px;
  text-decoration: none;
  min-width: 27px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 0 7px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: #a9b2bd;
  font: inherit;
  font-size: 11px;
  cursor: pointer;
  white-space: nowrap;
}
.m3d-vbtn:hover, .m3d-vbtn.active { background: rgba(255, 255, 255, .08); color: #f1f4f6; }
.m3d-vsep { width: 1px; height: 14px; background: rgba(255, 255, 255, .1); margin: 0 2px; }
.m3d-view-label {
  position: absolute;
  top: 14px;
  left: 14px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  pointer-events: none;
  max-width: calc(100% - 320px);
}
.m3d-view-label span { font-size: 10px; color: #8b95a0; font-weight: 500; }
.m3d-view-label b { font-size: 12px; color: #e7ebef; font-weight: 550; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.m3d-view-footer {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 7px 12px;
  border-top: 1px solid rgba(255, 255, 255, .07);
  background: rgba(20, 23, 26, .88);
  backdrop-filter: blur(8px);
  pointer-events: none;
}
.m3d-view-hint { display: inline-flex; align-items: center; gap: 5px; color: #8f99a4; font-size: 10.5px; }
.m3d-stats { display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: 12px; max-width: 70%; }
.m3d-stat { display: flex; align-items: baseline; gap: 4px; color: #8f99a4; font-size: 10.5px; white-space: nowrap; }
.m3d-stat b { color: #d6dbe1; font-size: 10.5px; font-weight: 550; }
.m3d-stat.good b { color: #67c99a; }
.m3d-stat.bad b { color: #ff8b8b; }
.m3d-empty {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 32px;
  pointer-events: none;
  background: var(--dsw-alias-bg-base);
}
.m3d-empty-art {
  width: 40px;
  height: 40px;
  margin-bottom: 14px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  display: grid;
  place-items: center;
}
.m3d-empty-art::before, .m3d-empty-art::after { display: none; }
.m3d-empty-art svg { width: 24px; height: 24px; }
.m3d-empty-title { font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary); margin-bottom: 5px; }
.m3d-empty-body { max-width: 360px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.6; }
.m3d-empty-tag {
  margin-top: 12px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 6px;
  padding: 3px 8px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font-size: 10.5px;
}
.m3d-spec-scroll { height: 100%; overflow: auto; padding: 20px; background: var(--dsw-alias-bg-base); }
.m3d-spec-sheet {
  width: min(860px, 100%);
  margin: 0 auto;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  overflow: hidden;
}
.m3d-spec-top { display: flex; align-items: flex-start; gap: 12px; padding: 16px 18px; border-bottom: 1px solid var(--dsw-alias-border-l1); }
.m3d-spec-top-icon {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  display: grid;
  place-items: center;
  flex: none;
  color: var(--dsw-alias-label-secondary);
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l1);
}
.m3d-spec-heading { min-width: 0; flex: 1; }
.m3d-spec-title { font-size: 16px; line-height: 1.35; font-weight: 600; margin-top: 1px; }
.m3d-spec-summary { font-size: 12px; color: var(--dsw-alias-label-secondary); margin-top: 3px; line-height: 1.55; }
.m3d-titleblock {
  display: flex;
  flex: none;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 6px;
  overflow: hidden;
  background: var(--dsw-alias-bg-base);
}
.m3d-titleblock div { padding: 5px 8px; min-width: 56px; border-left: 1px solid var(--dsw-alias-border-l1); }
.m3d-titleblock div:first-child { border-left: 0; }
.m3d-titleblock span { display: block; font-size: 9.5px; color: var(--dsw-alias-label-secondary); line-height: 1.3; }
.m3d-titleblock b { display: block; font-size: 10.5px; font-weight: 600; margin-top: 2px; white-space: nowrap; }
.m3d-spec-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.m3d-spec-cell { padding: 13px 18px; min-width: 0; border-top: 1px solid var(--dsw-alias-border-l1); }
.m3d-spec-cell:nth-child(odd) { border-right: 1px solid var(--dsw-alias-border-l1); }
.m3d-spec-cell.wide { grid-column: 1 / -1; border-right: 0; }
.m3d-spec-key { font-size: 10.5px; color: var(--dsw-alias-label-secondary); font-weight: 500; }
.m3d-spec-value { font-size: 12.5px; margin-top: 3px; overflow-wrap: anywhere; }
.m3d-spec-overall { font-size: 16px; font-weight: 600; font-variant-numeric: tabular-nums; }
.m3d-feature-list { display: flex; flex-direction: column; gap: 0; margin-top: 2px; }
.m3d-feature { display: grid; grid-template-columns: 24px minmax(0, 1fr); gap: 9px; padding: 8px 0; border-top: 1px solid var(--dsw-alias-border-l1); }
.m3d-feature:first-child { border-top: 0; }
.m3d-feature-idx {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  display: grid;
  place-items: center;
  color: var(--dsw-alias-label-secondary);
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l1);
  font-size: 9.5px;
  font-weight: 600;
}
.m3d-feature-name { font-size: 12px; font-weight: 600; }
.m3d-feature-desc { font-size: 11.5px; color: var(--dsw-alias-label-secondary); margin-top: 1px; white-space: pre-wrap; }
.m3d-feature-tags { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 4px; }
.m3d-feature-tag { font-size: 10.5px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-secondary); padding: 1px 6px; border-radius: 4px; }
.m3d-spec-list { margin-top: 5px; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 4px; }
.m3d-spec-list li { position: relative; padding-left: 12px; font-size: 11.5px; color: var(--dsw-alias-label-secondary); line-height: 1.55; }
.m3d-spec-list li::before { content: ""; position: absolute; left: 2px; top: 7px; width: 3px; height: 3px; border-radius: 50%; background: var(--dsw-alias-border-l2); }
.m3d-spec-actions { display: flex; align-items: center; justify-content: flex-end; gap: 8px; padding: 12px 18px; background: var(--dsw-alias-bg-layer-1); border-top: 1px solid var(--dsw-alias-border-l1); }
.m3d-empty-pane { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; padding: 30px; color: var(--dsw-alias-label-secondary); text-align: center; font-size: 12.5px; }
.m3d-empty-pane b { color: var(--dsw-alias-label-primary); font-size: 13px; }
.m3d-spin { animation: m3d-spin 1s linear infinite; }
@keyframes m3d-spin { to { transform: rotate(360deg); } }
body:not([data-model3d-session="1"]) [data-conversation-tabs] button:nth-last-child(-n+2) { display: none !important; }
@media (max-width: 860px) {
  .m3d-titleblock { display: none; }
  .m3d-view-hint { display: none; }
  .m3d-view-label { display: none; }
}
`

    function Icon({ name, size = 16, className, strokeWidth = 1.7 }) {
      const common = {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        className,
        'aria-hidden': true,
        focusable: 'false',
      }
      const paths = {
        cube: [
          ['M12 2.7 21 7.4v9.2L12 21.3 3 16.6V7.4L12 2.7Z'],
          ['M3.4 7.5 12 12l8.6-4.5'],
          ['M12 12v9.1'],
        ],
        spark: [
          ['M12 3.1 13.7 8.6 19 10.3l-5.3 1.7L12 17.5l-1.7-5.5L5 10.3l5.3-1.7L12 3.1Z'],
          ['M18.6 3.4v3.2'],
          ['M17 5h3.2'],
        ],
        send: [
          ['M4.2 11.4 20 4.2l-4.5 15.5-4.1-6.2-7.2-2.1Z'],
          ['M11.4 13.5 20 4.2'],
        ],
        ellipsis: [
          ['M5 12h.01'],
          ['M12 12h.01'],
          ['M19 12h.01'],
        ],
        edit: [
          ['M4 20h4L19 9l-4-4L4 16v4Z'],
          ['m13.5 6.5 4 4'],
        ],
        trash: [
          ['M4 7h16'],
          ['M7 7v13h10V7'],
          ['M9 7V4h6v3'],
          ['M10 11v5'],
          ['M14 11v5'],
        ],
        search: [
          ['M10.8 4.5a6.3 6.3 0 1 0 0 12.6 6.3 6.3 0 0 0 0-12.6Z'],
          ['m15.4 15.4 4.1 4.1'],
        ],
        back: [['m14.5 6.5-5.5 5.5 5.5 5.5']],
        folder: [
          ['M3 6.5h6l2 2h10v10.5H3V6.5Z'],
          ['M3 10.5h18'],
        ],
        plus: [
          ['M12 5v14'],
          ['M5 12h14'],
        ],
        download: [
          ['M12 3v11.5'],
          ['M7.5 10.5 12 15l4.5-4.5'],
          ['M4 19.5h16'],
        ],
        code: [
          ['m8.5 7-5 5 5 5'],
          ['m15.5 7 5 5-5 5'],
        ],
        spec: [
          ['M6 3.2h8l4.2 4.2V21H6V3.2Z'],
          ['M14 3.4v4.3h4.2'],
          ['M9 12h6'],
          ['M9 15.5h6'],
          ['M9 18h3.5'],
        ],
        wire: [
          ['M12 2.7 21 7.4v9.2L12 21.3 3 16.6V7.4L12 2.7Z'],
          ['M3.4 7.5 12 12l8.6-4.5'],
          ['M12 12v9.1'],
          ['M7.7 5 16.3 9.5'],
          ['M7.7 9.5 16.3 5'],
        ],
        reset: [
          ['M4.5 4.5v5h5'],
          ['M4.7 9.4a8 8 0 1 1-.2 5.3'],
        ],
        check: [['m5 12.5 4.2 4.2L19 7']],
        alert: [
          ['M12 3 2.8 20h18.4L12 3Z'],
          ['M12 9v4.6'],
          ['M12 17.2v.1'],
        ],
        copy: [
          ['M9 9h10.5v10.5H9V9Z'],
          ['M6 15H4.5V3.5H16V6'],
        ],
        chevron: [['m8 10 4 4 4-4']],
        layers: [
          ['m12 3 9 4.6-9 4.6-9-4.6L12 3Z'],
          ['m3 12.2 9 4.6 9-4.6'],
          ['m3 16.7 9 4.6 9-4.6'],
        ],
        sparkles: [
          ['M12 3.5 13.4 7.6 17.5 9l-4.1 1.4L12 14.5l-1.4-4.1L6.5 9l4.1-1.4L12 3.5Z'],
          ['M18.5 14v4.5'],
          ['M16.2 16.2h4.6'],
        ],
      }
      const children = (paths[name] || []).map((item, index) =>
        h('path', { key: index, d: item[0] }),
      )
      return h('svg', common, children)
    }

    function flattenDict(input, prefix = '', output = {}) {
      for (const [key, value] of Object.entries(input)) {
        const next = prefix ? `${prefix}.${key}` : key
        if (value && typeof value === 'object' && !Array.isArray(value)) {
          flattenDict(value, next, output)
        } else {
          output[next] = String(value)
        }
      }
      return output
    }

    const API = '/api/model3d'

    async function api(path, options) {
      const response = await fetch(`${API}${path}`, {
        ...options,
        headers: {
          ...(options && options.body ? { 'content-type': 'application/json' } : {}),
          ...(options && options.headers ? options.headers : {}),
        },
        cache: 'no-store',
      })
      let payload
      try {
        payload = await response.json()
      } catch {
        payload = undefined
      }
      if (!response.ok || (payload && payload.ok === false)) {
        const message = payload && payload.error ? payload.error : `HTTP ${response.status}`
        const error = new Error(message)
        error.code = payload && payload.code
        throw error
      }
      return payload || {}
    }

    function formatNumber(value, digits = 1) {
      let number = Number(value)
      if (!Number.isFinite(number) && typeof value === 'string') {
        number = parseFloat(value.replace(/[^\d.+-]/g, ''))
      }
      if (!Number.isFinite(number)) return '—'
      return new Intl.NumberFormat(undefined, {
        maximumFractionDigits: digits,
        minimumFractionDigits: 0,
      }).format(number)
    }

    function sizeText(meta) {
      const size = meta && meta.bbox && meta.bbox.size
      if (!Array.isArray(size)) return '—'
      return size.map((value) => formatNumber(value, 2)).join(' × ')
    }

    function volumeText(meta) {
      if (!meta || !Number.isFinite(Number(meta.volume))) return '—'
      return formatNumber(Number(meta.volume) / 1000, 2)
    }

    function valueText(value, fallback) {
      if (value === undefined || value === null || value === '') return fallback
      if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
        return String(value)
      }
      if (Array.isArray(value)) return value.map((item) => valueText(item, '')).filter(Boolean).join(' · ')
      if (typeof value === 'object') {
        return Object.entries(value)
          .map(([key, item]) => `${key}: ${valueText(item, '')}`)
          .join(' · ')
      }
      return fallback
    }

    function overallText(overall) {
      if (!overall) return '—'
      if (typeof overall === 'string') return overall
      const length = overall.length ?? overall.L ?? overall.x
      const width = overall.width ?? overall.W ?? overall.y
      const height = overall.height ?? overall.H ?? overall.z
      if ([length, width, height].every((value) => value !== undefined && value !== null)) {
        return `${formatNumber(length, 2)} × ${formatNumber(width, 2)} × ${formatNumber(height, 2)} mm`
      }
      return valueText(overall, '—')
    }

    function Spinner({ size = 14 }) {
      return h(Icon, { name: 'reset', size, className: 'm3d-spin' })
    }

    function SpecView({ spec, model, t, busy, onRebuild, onCopy, readOnly }) {
      if (!spec) {
        return h(
          'div',
          { className: 'm3d-empty-pane' },
          h(Icon, { name: 'spec', size: 30 }),
          h('b', null, t('spec.empty')),
        )
      }
      const features = Array.isArray(spec.features) ? spec.features : []
      const assumptions = Array.isArray(spec.assumptions) ? spec.assumptions : []
      const notes = Array.isArray(spec.drawingNotes)
        ? spec.drawingNotes
        : Array.isArray(spec.notes)
          ? spec.notes
          : []
      const drawingNo = model && model.id ? model.id.slice(-8).toUpperCase() : 'DRAFT-001'
      return h(
        'div',
        { className: 'm3d-spec-scroll' },
        h(
          'article',
          { className: 'm3d-spec-sheet' },
          h(
            'div',
            { className: 'm3d-spec-top' },
            h('div', { className: 'm3d-spec-top-icon' }, h(Icon, { name: 'spec', size: 18 })),
            h(
              'div',
              { className: 'm3d-spec-heading' },
              h('h2', { className: 'm3d-spec-title' }, spec.title || spec.name || '3D Part'),
              spec.summary ? h('div', { className: 'm3d-spec-summary' }, spec.summary) : null,
            ),
            h(
              'div',
              { className: 'm3d-titleblock' },
              h('div', null, h('span', null, t('spec.drawing')), h('b', null, drawingNo)),
              h('div', null, h('span', null, t('spec.units')), h('b', null, spec.units || 'mm')),
              h('div', null, h('span', null, t('spec.scale')), h('b', null, '1:1')),
            ),
          ),
          h(
            'div',
            { className: 'm3d-spec-grid' },
            h(
              'div',
              { className: 'm3d-spec-cell' },
              h('div', { className: 'm3d-spec-key' }, t('spec.overall')),
              h('div', { className: 'm3d-spec-value m3d-spec-overall' }, overallText(spec.overall || spec.dimensions || spec.size)),
            ),
            h(
              'div',
              { className: 'm3d-spec-cell' },
              h('div', { className: 'm3d-spec-key' }, t('spec.material')),
              h('div', { className: 'm3d-spec-value' }, valueText(spec.material, t('spec.notSpecified'))),
            ),
            h(
              'div',
              { className: 'm3d-spec-cell' },
              h('div', { className: 'm3d-spec-key' }, t('spec.process')),
              h('div', { className: 'm3d-spec-value' }, valueText(spec.process, t('spec.notSpecified'))),
            ),
            h(
              'div',
              { className: 'm3d-spec-cell' },
              h('div', { className: 'm3d-spec-key' }, t('spec.tolerance')),
              h('div', { className: 'm3d-spec-value' }, valueText(spec.tolerances, t('spec.notSpecified'))),
            ),
            h(
              'div',
              { className: 'm3d-spec-cell' },
              h('div', { className: 'm3d-spec-key' }, t('spec.surface')),
              h('div', { className: 'm3d-spec-value' }, valueText(spec.surface, t('spec.notSpecified'))),
            ),
            features.length > 0
              ? h(
                  'div',
                  { className: 'm3d-spec-cell wide' },
                  h('div', { className: 'm3d-spec-key' }, t('spec.features')),
                  h(
                    'div',
                    { className: 'm3d-feature-list' },
                    features.map((feature, index) => {
                      const item = typeof feature === 'string' ? { name: feature } : feature || {}
                      const description =
                        item.description || item.detail || item.note || item.notes || ''
                      const tags = [item.dimensions, item.position, item.kind, item.type]
                        .filter((value) => value !== undefined && value !== null && value !== '')
                        .map((value) => valueText(value, ''))
                      return h(
                        'div',
                        { className: 'm3d-feature', key: `${item.name || 'feature'}-${index}` },
                        h('div', { className: 'm3d-feature-idx' }, String(index + 1).padStart(2, '0')),
                        h(
                          'div',
                          null,
                          h('div', { className: 'm3d-feature-name' }, item.name || item.label || `Feature ${index + 1}`),
                          description ? h('div', { className: 'm3d-feature-desc' }, valueText(description, '')) : null,
                          tags.length > 0
                            ? h(
                                'div',
                                { className: 'm3d-feature-tags' },
                                tags.map((tag, tagIndex) =>
                                  h('span', { className: 'm3d-feature-tag', key: tagIndex }, tag),
                                ),
                              )
                            : null,
                        ),
                      )
                    }),
                  ),
                )
              : null,
            assumptions.length > 0
              ? h(
                  'div',
                  { className: 'm3d-spec-cell wide' },
                  h('div', { className: 'm3d-spec-key' }, t('spec.assumptions')),
                  h(
                    'ul',
                    { className: 'm3d-spec-list' },
                    assumptions.map((item, index) =>
                      h('li', { key: index }, valueText(item, '')),
                    ),
                  ),
                )
              : null,
            notes.length > 0
              ? h(
                  'div',
                  { className: 'm3d-spec-cell wide' },
                  h('div', { className: 'm3d-spec-key' }, t('spec.notes')),
                  h(
                    'ul',
                    { className: 'm3d-spec-list' },
                    notes.map((item, index) => h('li', { key: index }, valueText(item, ''))),
                  ),
                )
              : null,
          ),
          readOnly
            ? null
            : h(
                'div',
                { className: 'm3d-spec-actions' },
                h(
                  'button',
                  { type: 'button', className: 'm3d-btn sm ghost', onClick: onCopy },
                  h(Icon, { name: 'copy', size: 12 }),
                  t('spec.copy'),
                ),
                h(
                  'button',
                  { type: 'button', className: 'm3d-btn sm primary', onClick: onRebuild, disabled: busy },
                  h(Icon, { name: 'spark', size: 12 }),
                  t('spec.rebuild'),
                ),
              ),
        ),
      )
    }

    function parseBinaryStl(buffer) {
      const view = new DataView(buffer)
      if (buffer.byteLength < 84) return undefined
      const count = view.getUint32(80, true)
      if (count <= 0) return undefined
      if (84 + count * 50 !== buffer.byteLength) return undefined
      const positions = new Float32Array(count * 9)
      const normals = new Float32Array(count * 9)
      let offset = 84
      for (let triangle = 0; triangle < count; triangle += 1) {
        const nx = view.getFloat32(offset, true)
        const ny = view.getFloat32(offset + 4, true)
        const nz = view.getFloat32(offset + 8, true)
        const base = triangle * 9
        for (let vertex = 0; vertex < 3; vertex += 1) {
          const at = offset + 12 + vertex * 12
          positions[base + vertex * 3] = view.getFloat32(at, true)
          positions[base + vertex * 3 + 1] = view.getFloat32(at + 4, true)
          positions[base + vertex * 3 + 2] = view.getFloat32(at + 8, true)
          normals[base + vertex * 3] = nx
          normals[base + vertex * 3 + 1] = ny
          normals[base + vertex * 3 + 2] = nz
        }
        offset += 50
      }
      return { positions, normals, triangles: count }
    }

    function parseAsciiStl(text) {
      const positions = []
      const normals = []
      let normal = [0, 0, 0]
      let vertices = []
      for (const raw of text.split(/\r?\n/)) {
        const line = raw.trim()
        if (line.startsWith('facet normal')) {
          const parts = line.split(/\s+/)
          normal = [Number(parts[2]), Number(parts[3]), Number(parts[4])]
          vertices = []
        } else if (line.startsWith('vertex')) {
          const parts = line.split(/\s+/)
          vertices.push([Number(parts[1]), Number(parts[2]), Number(parts[3])])
          if (vertices.length === 3) {
            for (const vertex of vertices) {
              positions.push(vertex[0], vertex[1], vertex[2])
              normals.push(normal[0], normal[1], normal[2])
            }
          }
        }
      }
      if (positions.length === 0) return undefined
      return {
        positions: new Float32Array(positions),
        normals: new Float32Array(normals),
        triangles: positions.length / 9,
      }
    }

    function parseStl(buffer) {
      const binary = parseBinaryStl(buffer)
      if (binary) return binary
      const text = new TextDecoder('utf-8').decode(buffer)
      const ascii = parseAsciiStl(text)
      if (ascii) return ascii
      throw new Error('无法解析 STL 文件')
    }

    function boundsOf(positions) {
      const min = [Infinity, Infinity, Infinity]
      const max = [-Infinity, -Infinity, -Infinity]
      for (let i = 0; i < positions.length; i += 3) {
        for (let axis = 0; axis < 3; axis += 1) {
          const value = positions[i + axis]
          if (value < min[axis]) min[axis] = value
          if (value > max[axis]) max[axis] = value
        }
      }
      const size = [max[0] - min[0], max[1] - min[1], max[2] - min[2]]
      const center = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2]
      return { min, max, size, center, maxDim: Math.max(size[0], size[1], size[2], 0.001) }
    }

    function edgeBuffer(positions) {
      const count = positions.length / 9
      if (count > 80000) return undefined
      const output = new Float32Array(positions.length * 2)
      let at = 0
      for (let triangle = 0; triangle < count; triangle += 1) {
        const base = triangle * 9
        const pairs = [
          [0, 1],
          [1, 2],
          [2, 0],
        ]
        for (const pair of pairs) {
          for (const vertex of pair) {
            const source = base + vertex * 3
            output[at] = positions[source]
            output[at + 1] = positions[source + 1]
            output[at + 2] = positions[source + 2]
            at += 3
          }
        }
      }
      return output
    }

    function perspective(fov, aspect, near, far) {
      const f = 1 / Math.tan(fov / 2)
      const range = 1 / (near - far)
      return new Float32Array([
        f / aspect, 0, 0, 0,
        0, f, 0, 0,
        0, 0, (near + far) * range, -1,
        0, 0, 2 * near * far * range, 0,
      ])
    }

    function normalize3(value) {
      const length = Math.hypot(value[0], value[1], value[2]) || 1
      return [value[0] / length, value[1] / length, value[2] / length]
    }

    function cross3(a, b) {
      return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
    }

    function dot3(a, b) {
      return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
    }

    function lookAt(eye, target, up) {
      const z = normalize3([eye[0] - target[0], eye[1] - target[1], eye[2] - target[2]])
      const x = normalize3(cross3(up, z))
      const y = cross3(z, x)
      return new Float32Array([
        x[0], y[0], z[0], 0,
        x[1], y[1], z[1], 0,
        x[2], y[2], z[2], 0,
        -dot3(x, eye), -dot3(y, eye), -dot3(z, eye), 1,
      ])
    }

    function compileShader(gl, type, source) {
      const shader = gl.createShader(type)
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const log = gl.getShaderInfoLog(shader)
        gl.deleteShader(shader)
        throw new Error(`Shader compile failed: ${log}`)
      }
      return shader
    }

    function createProgram(gl) {
      const vertex = `
        attribute vec3 aPos;
        attribute vec3 aNormal;
        uniform mat4 uView;
        uniform mat4 uProj;
        varying vec3 vNormal;
        varying vec3 vView;
        void main() {
          vec4 p = uView * vec4(aPos, 1.0);
          vView = p.xyz;
          vNormal = mat3(uView) * aNormal;
          gl_Position = uProj * p;
        }
      `
      const fragment = `
        precision mediump float;
        varying vec3 vNormal;
        varying vec3 vView;
        uniform vec3 uColor;
        uniform float uAlpha;
        uniform float uFlat;
        void main() {
          if (uFlat > 0.5) {
            gl_FragColor = vec4(uColor, uAlpha);
            return;
          }
          vec3 n = normalize(vNormal);
          if (!gl_FrontFacing) n = -n;
          vec3 viewDir = normalize(-vView);
          vec3 lightA = normalize(vec3(-0.35, 0.45, 0.82));
          vec3 lightB = normalize(vec3(0.68, -0.22, 0.28));
          float diffuse = max(dot(n, lightA), 0.0);
          float fill = max(dot(n, lightB), 0.0) * 0.28;
          float rim = pow(1.0 - max(dot(n, viewDir), 0.0), 2.1);
          vec3 color = uColor * (0.30 + 0.70 * diffuse) + uColor * fill;
          color += vec3(0.26, 0.56, 0.83) * rim * 0.62;
          gl_FragColor = vec4(color, uAlpha);
        }
      `
      const vs = compileShader(gl, gl.VERTEX_SHADER, vertex)
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragment)
      const program = gl.createProgram()
      gl.attachShader(program, vs)
      gl.attachShader(program, fs)
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(`Program link failed: ${gl.getProgramInfoLog(program)}`)
      }
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      return program
    }

    function makeBuffer(gl, data) {
      const buffer = gl.createBuffer()
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
      return buffer
    }

    function niceStep(value) {
      const power = Math.pow(10, Math.floor(Math.log10(value)))
      const normalized = value / power
      const step = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10
      return step * power
    }

    function gridGeometry(bounds) {
      const extent = bounds.maxDim * 1.8
      const step = niceStep(extent / 8)
      const half = Math.ceil(extent / 2 / step) * step
      const z = bounds.min[2] - bounds.maxDim * 0.001
      const cx = bounds.center[0]
      const cy = bounds.center[1]
      const lines = []
      for (let value = -half; value <= half + 1e-6; value += step) {
        lines.push(cx + value, cy - half, z, cx + value, cy + half, z)
        lines.push(cx - half, cy + value, z, cx + half, cy + value, z)
      }
      return new Float32Array(lines)
    }

    function axisGeometry(bounds) {
      const length = bounds.maxDim * 0.55
      const z = bounds.min[2] + bounds.maxDim * 0.001
      const cx = bounds.center[0]
      const cy = bounds.center[1]
      return {
        x: new Float32Array([cx, cy, z, cx + length, cy, z]),
        y: new Float32Array([cx, cy, z, cx, cy + length, z]),
        z: new Float32Array([cx, cy, z, cx, cy, z + length]),
      }
    }

    function MeshViewer({ url, wireframe, viewCommand, t, onReady }) {
      const canvasRef = React.useRef(null)
      const hostRef = React.useRef(null)
      const rendererRef = React.useRef(null)
      const [state, setState] = React.useState({ status: 'loading', error: '' })

      React.useEffect(() => {
        let disposed = false
        const canvas = canvasRef.current
        const host = hostRef.current
        if (!canvas || !host) return undefined
        let gl
        try {
          gl = canvas.getContext('webgl', {
            alpha: true,
            antialias: true,
            premultipliedAlpha: false,
          })
        } catch {
          gl = null
        }
        if (!gl) {
          setState({ status: 'error', error: '当前浏览器不支持 WebGL' })
          return undefined
        }
        const program = createProgram(gl)
        const locations = {
          pos: gl.getAttribLocation(program, 'aPos'),
          normal: gl.getAttribLocation(program, 'aNormal'),
          view: gl.getUniformLocation(program, 'uView'),
          proj: gl.getUniformLocation(program, 'uProj'),
          color: gl.getUniformLocation(program, 'uColor'),
          alpha: gl.getUniformLocation(program, 'uAlpha'),
          flat: gl.getUniformLocation(program, 'uFlat'),
        }
        const renderer = {
          gl,
          program,
          locations,
          mesh: undefined,
          edges: undefined,
          grid: undefined,
          axes: undefined,
          bounds: undefined,
          wireframe: Boolean(wireframe),
          azimuth: -0.72,
          elevation: 0.52,
          distance: 2.35,
          frame: 0,
          dirty: true,
          scheduled: false,
          raf: 0,
          width: 0,
          height: 0,
        }
        rendererRef.current = renderer

        function requestDraw() {
          if (renderer.scheduled || disposed) return
          renderer.scheduled = true
          renderer.raf = requestAnimationFrame(() => {
            renderer.scheduled = false
            if (!disposed) draw()
          })
        }

        function resize() {
          const rect = host.getBoundingClientRect()
          const dpr = Math.min(window.devicePixelRatio || 1, 2)
          const width = Math.max(1, Math.round(rect.width * dpr))
          const height = Math.max(1, Math.round(rect.height * dpr))
          if (renderer.width === width && renderer.height === height) return
          renderer.width = width
          renderer.height = height
          canvas.width = width
          canvas.height = height
          gl.viewport(0, 0, width, height)
        }

        function drawBuffer(buffer, mode, count, color, alpha, flat, depthTest) {
          if (!buffer) return
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
          gl.enableVertexAttribArray(locations.pos)
          gl.vertexAttribPointer(locations.pos, 3, gl.FLOAT, false, 0, 0)
          if (locations.normal >= 0) {
            gl.disableVertexAttribArray(locations.normal)
            gl.vertexAttrib3f(locations.normal, 0, 0, 1)
          }
          gl.uniform3f(locations.color, color[0], color[1], color[2])
          gl.uniform1f(locations.alpha, alpha)
          gl.uniform1f(locations.flat, flat ? 1 : 0)
          if (depthTest) gl.enable(gl.DEPTH_TEST)
          else gl.disable(gl.DEPTH_TEST)
          gl.drawArrays(mode, 0, count)
        }

        function draw() {
          if (!renderer.bounds) return
          resize()
          const aspect = renderer.width / renderer.height
          const bounds = renderer.bounds
          const radius = bounds.maxDim * renderer.distance
          const ce = Math.cos(renderer.elevation)
          const eye = [
            bounds.center[0] + radius * ce * Math.cos(renderer.azimuth),
            bounds.center[1] + radius * ce * Math.sin(renderer.azimuth),
            bounds.center[2] + radius * Math.sin(renderer.elevation),
          ]
          const view = lookAt(eye, bounds.center, [0, 0, 1])
          const near = Math.max(bounds.maxDim * 0.012, 0.02)
          const far = Math.max(bounds.maxDim * 40, 100)
          const projection = perspective((38 * Math.PI) / 180, aspect, near, far)

          gl.clearColor(0, 0, 0, 0)
          gl.clearDepth(1)
          gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
          gl.useProgram(program)
          gl.uniformMatrix4fv(locations.view, false, view)
          gl.uniformMatrix4fv(locations.proj, false, projection)
          gl.enable(gl.BLEND)
          gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
          gl.depthMask(false)
          drawBuffer(renderer.grid, gl.LINES, renderer.grid ? renderer.grid.length / 3 : 0, [0.32, 0.48, 0.64], 0.2, true, true)
          gl.depthMask(true)
          if (renderer.axes) {
            drawBuffer(renderer.axes.x, gl.LINES, 2, [0.92, 0.36, 0.38], 0.85, true, false)
            drawBuffer(renderer.axes.y, gl.LINES, 2, [0.34, 0.84, 0.6], 0.85, true, false)
            drawBuffer(renderer.axes.z, gl.LINES, 2, [0.38, 0.64, 1], 0.85, true, false)
          }
          gl.enable(gl.DEPTH_TEST)
          gl.depthFunc(gl.LEQUAL)
          gl.depthMask(true)
          gl.disable(gl.BLEND)
          gl.bindBuffer(gl.ARRAY_BUFFER, renderer.mesh.positions)
          gl.enableVertexAttribArray(locations.pos)
          gl.vertexAttribPointer(locations.pos, 3, gl.FLOAT, false, 0, 0)
          gl.bindBuffer(gl.ARRAY_BUFFER, renderer.mesh.normals)
          gl.enableVertexAttribArray(locations.normal)
          gl.vertexAttribPointer(locations.normal, 3, gl.FLOAT, false, 0, 0)
          gl.uniform3f(locations.color, 0.18, 0.76, 0.69)
          gl.uniform1f(locations.alpha, 1)
          gl.uniform1f(locations.flat, 0)
          gl.drawArrays(gl.TRIANGLES, 0, renderer.mesh.count)
          if (renderer.wireframe && renderer.edges) {
            gl.disable(gl.DEPTH_TEST)
            gl.enable(gl.BLEND)
            gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
            drawBuffer(renderer.edges, gl.LINES, renderer.edges.length / 3, [0.66, 0.87, 0.97], 0.24, true, false)
            gl.disable(gl.BLEND)
          }
        }

        function fit() {
          if (!renderer.bounds) return
          renderer.azimuth = -0.72
          renderer.elevation = 0.52
          renderer.distance = 2.35
          requestDraw()
        }

        function setView(name) {
          if (!renderer.bounds) return
          if (name === 'iso') {
            renderer.azimuth = -0.72
            renderer.elevation = 0.52
          } else if (name === 'front') {
            renderer.azimuth = -Math.PI / 2
            renderer.elevation = 0
          } else if (name === 'top') {
            renderer.azimuth = -Math.PI / 2
            renderer.elevation = 1.5
          } else if (name === 'reset') {
            fit()
            return
          }
          renderer.distance = 2.35
          requestDraw()
        }

        renderer.setView = setView
        renderer.fit = fit
        renderer.setWireframe = (value) => {
          renderer.wireframe = Boolean(value)
          requestDraw()
        }

        const resizeObserver = new ResizeObserver(requestDraw)
        resizeObserver.observe(host)

        let dragging = false
        let lastX = 0
        let lastY = 0
        const onPointerDown = (event) => {
          dragging = true
          lastX = event.clientX
          lastY = event.clientY
          canvas.setPointerCapture?.(event.pointerId)
          canvas.style.cursor = 'grabbing'
        }
        const onPointerMove = (event) => {
          if (!dragging) return
          const dx = event.clientX - lastX
          const dy = event.clientY - lastY
          lastX = event.clientX
          lastY = event.clientY
          renderer.azimuth -= dx * 0.007
          renderer.elevation = Math.max(-1.48, Math.min(1.52, renderer.elevation - dy * 0.006))
          requestDraw()
        }
        const onPointerUp = (event) => {
          dragging = false
          canvas.releasePointerCapture?.(event.pointerId)
          canvas.style.cursor = 'grab'
        }
        const onWheel = (event) => {
          event.preventDefault()
          renderer.distance = Math.max(1.15, Math.min(6.2, renderer.distance * Math.exp(event.deltaY * 0.001)))
          requestDraw()
        }
        const onDoubleClick = () => fit()
        canvas.addEventListener('pointerdown', onPointerDown)
        canvas.addEventListener('pointermove', onPointerMove)
        canvas.addEventListener('pointerup', onPointerUp)
        canvas.addEventListener('pointercancel', onPointerUp)
        canvas.addEventListener('wheel', onWheel, { passive: false })
        canvas.addEventListener('dblclick', onDoubleClick)

        setState({ status: 'loading', error: '' })
        fetch(url, { cache: 'no-store' })
          .then((response) => {
            if (!response.ok) throw new Error(`HTTP ${response.status}`)
            return response.arrayBuffer()
          })
          .then((buffer) => {
            if (disposed) return
            const parsed = parseStl(buffer)
            const bounds = boundsOf(parsed.positions)
            renderer.mesh = {
              positions: makeBuffer(gl, parsed.positions),
              normals: makeBuffer(gl, parsed.normals),
              count: parsed.triangles * 3,
            }
            const edges = edgeBuffer(parsed.positions)
            renderer.edges = edges ? makeBuffer(gl, edges) : undefined
            const grid = gridGeometry(bounds)
            renderer.grid = makeBuffer(gl, grid)
            const axes = axisGeometry(bounds)
            renderer.axes = {
              x: makeBuffer(gl, axes.x),
              y: makeBuffer(gl, axes.y),
              z: makeBuffer(gl, axes.z),
            }
            renderer.bounds = bounds
            setState({ status: 'ready', error: '' })
            if (onReady) onReady({ triangles: parsed.triangles, bounds })
            requestDraw()
          })
          .catch((error) => {
            if (disposed) return
            setState({ status: 'error', error: error instanceof Error ? error.message : String(error) })
          })

        return () => {
          disposed = true
          cancelAnimationFrame(renderer.raf)
          resizeObserver.disconnect()
          canvas.removeEventListener('pointerdown', onPointerDown)
          canvas.removeEventListener('pointermove', onPointerMove)
          canvas.removeEventListener('pointerup', onPointerUp)
          canvas.removeEventListener('pointercancel', onPointerUp)
          canvas.removeEventListener('wheel', onWheel)
          canvas.removeEventListener('dblclick', onDoubleClick)
          const buffers = [renderer.mesh?.positions, renderer.mesh?.normals, renderer.edges, renderer.grid]
          if (renderer.axes) buffers.push(renderer.axes.x, renderer.axes.y, renderer.axes.z)
          for (const buffer of buffers) if (buffer) gl.deleteBuffer(buffer)
          gl.deleteProgram(program)
          rendererRef.current = null
        }
      }, [url])

      React.useEffect(() => {
        const renderer = rendererRef.current
        if (!renderer) return
        renderer.setWireframe(wireframe)
      }, [wireframe])

      React.useEffect(() => {
        const renderer = rendererRef.current
        if (!renderer || !viewCommand || !viewCommand.name) return
        renderer.setView(viewCommand.name)
      }, [viewCommand])

      return h(
        'div',
        { ref: hostRef, style: { position: 'absolute', inset: 0 } },
        h('canvas', { ref: canvasRef, className: 'm3d-canvas', 'aria-label': t('viewer.label') }),
        h('div', { className: 'm3d-grid-fade' }),
        state.status === 'loading'
          ? h(
              'div',
              {
                style: {
                  position: 'absolute',
                  inset: 0,
                  display: 'grid',
                  placeItems: 'center',
                  color: '#9bb4ca',
                  fontSize: 11,
                  pointerEvents: 'none',
                },
              },
              h(Spinner, { size: 18 }),
              h('span', { style: { marginLeft: 8 } }, t('viewer.loading')),
            )
          : null,
        state.status === 'error'
          ? h(
              'div',
              {
                style: {
                  position: 'absolute',
                  inset: 0,
                  display: 'grid',
                  placeItems: 'center',
                  color: '#ff9a9a',
                  fontSize: 11,
                  background: 'rgba(5,12,20,.55)',
                },
              },
              `${t('viewer.loadFailed')} · ${state.error}`,
            )
          : null,
      )
    }

    function useSessionData(sessionId) {
      const [state, setState] = React.useState({ status: 'loading' })
      const serialRef = React.useRef('')
      React.useEffect(() => {
        if (!sessionId) {
          setState({ status: 'empty' })
          return undefined
        }
        let alive = true
        let inFlight = false
        serialRef.current = ''
        setState({ status: 'loading' })
        const load = async () => {
          if (inFlight || !alive) return
          inFlight = true
          try {
            const data = await api(`/session-state?sessionId=${encodeURIComponent(sessionId)}`)
            if (!alive) return
            const serialized = JSON.stringify(data)
            if (serialized !== serialRef.current) {
              serialRef.current = serialized
              setState({ status: 'ready', data })
            } else {
              setState((current) => (current.status === 'ready' ? current : { status: 'ready', data }))
            }
          } catch (error) {
            if (!alive) return
            setState((current) =>
              current.status === 'ready'
                ? current
                : { status: 'error', error: error instanceof Error ? error.message : String(error) },
            )
          } finally {
            inFlight = false
          }
        }
        load()
        const timer = setInterval(load, 1800)
        const onVisibility = () => {
          if (!document.hidden) load()
        }
        document.addEventListener('visibilitychange', onVisibility)
        return () => {
          alive = false
          clearInterval(timer)
          document.removeEventListener('visibilitychange', onVisibility)
        }
      }, [sessionId])
      return state
    }

    function SessionLoading({ t }) {
      return h(
        'div',
        { className: 'm3d-session-view' },
        h(
          'div',
          { className: 'm3d-session-loading', role: 'status' },
          h(Spinner, { size: 18 }),
          h('span', null, t('session.loading')),
        ),
      )
    }

    function SessionEmpty({ t, icon, title, body, tag }) {
      return h(
        'div',
        { className: 'm3d-session-view' },
        h(
          'div',
          { className: 'm3d-empty' },
          h('div', { className: 'm3d-empty-art' }, h(Icon, { name: icon, size: 24 })),
          h('div', { className: 'm3d-empty-title' }, title),
          h('div', { className: 'm3d-empty-body' }, body),
          tag ? h('div', { className: 'm3d-empty-tag' }, tag) : null,
        ),
      )
    }

    function inlineText(line) {
      return line.replace(/\*\*(.+?)\*\*/g, '$1').replace(/`(.+?)`/g, '$1')
    }

    function MarkdownDoc({ text, t }) {
      const lines = String(text || '').replace(/\r/g, '').split('\n')
      const blocks = []
      let list = null
      const flush = () => {
        if (list) {
          blocks.push(
            h(
              'ul',
              { className: 'm3d-doc-list', key: `list-${blocks.length}` },
              list.map((item, index) => h('li', { key: index }, inlineText(item))),
            ),
          )
          list = null
        }
      }
      lines.forEach((raw, index) => {
        const line = raw.trim()
        if (!line) {
          flush()
          return
        }
        const bullet = line.match(/^[-*+]\s+(.*)$/)
        if (bullet) {
          ;(list ||= []).push(bullet[1])
          return
        }
        flush()
        if (/^#\s/.test(line)) {
          blocks.push(h('h1', { key: index }, inlineText(line.replace(/^#\s+/, ''))))
          return
        }
        if (/^##\s/.test(line)) {
          blocks.push(h('h2', { key: index }, inlineText(line.replace(/^##\s+/, ''))))
          return
        }
        if (/^###\s/.test(line)) {
          blocks.push(h('h3', { key: index }, inlineText(line.replace(/^###\s+/, ''))))
          return
        }
        blocks.push(h('p', { key: index }, inlineText(line)))
      })
      flush()
      return h('div', { className: 'm3d-doc-body' }, blocks)
    }

    function DrawingSheet({ source, caption, alt, t, fileName }) {
      if (!source) return null
      return h(
        'div',
        { className: 'm3d-drawing' },
        h(
          'figure',
          { className: 'm3d-drawing-view' },
          h('img', {
            src: source,
            alt: alt || t('drawing.alt'),
            loading: 'lazy',
            draggable: false,
          }),
          h(
            'figcaption',
            null,
            h('span', null, caption),
            h(
              'a',
              {
                className: 'm3d-drawing-link',
                href: `${source}${source.includes('?') ? '&' : '?'}download=1`,
                download: fileName || 'drawing.svg',
                title: fileName || 'drawing.svg',
              },
              h(Icon, { name: 'download', size: 11 }),
              'SVG',
            ),
          ),
        ),
      )
    }

    function SessionSpecView({ sessionId, t, useProjection }) {
      const preset = useProjection('agentPreset')
      const state = useSessionData(sessionId)
      if (preset === undefined) return h(SessionLoading, { t })
      if (preset !== 'model3d') {
        return h(SessionEmpty, {
          t,
          icon: 'spec',
          title: t('session.notModelingTitle'),
          body: t('session.notModelingBody'),
        })
      }
      if (!sessionId) {
        return h(SessionEmpty, { t, icon: 'spec', title: t('session.noSession'), body: t('session.noSessionBody') })
      }
      if (state.status === 'loading' || state.status === 'empty') return h(SessionLoading, { t })
      if (state.status === 'error') {
        return h(SessionEmpty, {
          t,
          icon: 'alert',
          title: t('session.errorTitle'),
          body: t('session.errorBody', { error: state.error }),
        })
      }
      const docText = typeof state.data?.specText === 'string' ? state.data.specText.trim() : ''
      const modelSheet = state.data?.drawings?.sheet
      const specSheet = state.data?.specDrawingUrl
      const hasDrawings = Boolean(modelSheet || specSheet)
      if (docText || hasDrawings) {
        return h(
          'div',
          { className: 'm3d-session-view' },
          h(
            'div',
            { className: 'm3d-doc-scroll' },
            h(
              'article',
              { className: 'm3d-doc' },
              h(
                'div',
                { className: 'm3d-doc-head' },
                h(Icon, { name: 'spec', size: 15 }),
                h('h1', null, t('spec.title')),
                h(
                  'a',
                  {
                    className: 'm3d-doc-source',
                    href: `/api/model3d/session-files/${encodeURIComponent(sessionId)}/part.stl?download=1`,
                    title: 'part.stl',
                  },
                  'STL',
                ),
              ),
              hasDrawings
                ? h(DrawingSheet, {
                    source: modelSheet || specSheet,
                    caption: modelSheet ? t('drawing.caption') : t('drawing.captionSpec'),
                    alt: modelSheet ? t('drawing.alt') : t('drawing.altSpec'),
                    fileName: modelSheet ? 'drawing.svg' : 'spec-drawing.svg',
                    t,
                  })
                : null,
              docText
                ? h(MarkdownDoc, { text: docText, t })
                : h('p', { className: 'm3d-doc-hint' }, t('session.specHint')),
            ),
          ),
        )
      }
      const spec = state.data && state.data.spec
      if (!spec) {
        return h(SessionEmpty, {
          t,
          icon: 'spec',
          title: t('session.emptySpecTitle'),
          body: t('session.emptySpecBody'),
        })
      }
      return h('div', { className: 'm3d-session-view' }, h(SpecView, { spec, model: state.data.model, t, readOnly: true }))
    }

    function SessionModelView({ sessionId, t, useProjection }) {
      const preset = useProjection('agentPreset')
      const state = useSessionData(sessionId)
      const [wireframe, setWireframe] = React.useState(false)
      const [viewCommand, setViewCommand] = React.useState({ name: 'iso', seq: 0 })
      const [meshInfo, setMeshInfo] = React.useState(null)
      const model = state.status === 'ready' ? state.data?.model : null
      const stlUrl = model?.stlUrl || ''
      React.useEffect(() => {
        setMeshInfo(null)
      }, [stlUrl])
      if (preset === undefined) return h(SessionLoading, { t })
      if (preset !== 'model3d') {
        return h(SessionEmpty, {
          t,
          icon: 'cube',
          title: t('session.notModelingTitle'),
          body: t('session.notModelingBody'),
        })
      }
      if (!sessionId) {
        return h(SessionEmpty, { t, icon: 'cube', title: t('session.noSession'), body: t('session.noSessionBody') })
      }
      if (state.status === 'loading' || state.status === 'empty') return h(SessionLoading, { t })
      if (state.status === 'error') {
        return h(SessionEmpty, {
          t,
          icon: 'alert',
          title: t('session.errorTitle'),
          body: t('session.errorBody', { error: state.error }),
        })
      }
      if (!model) {
        return h(SessionEmpty, {
          t,
          icon: 'cube',
          title: t('session.emptyModelTitle'),
          body: t('session.emptyModelBody'),
        })
      }
      const issueView = (name) => setViewCommand({ name, seq: Date.now() })
      return h(
        'div',
        { className: 'm3d-session-view' },
        h(
          'div',
          { className: 'm3d-session-stage' },
          h(MeshViewer, { key: stlUrl, url: stlUrl, wireframe, viewCommand, t, onReady: setMeshInfo }),
          h('div', { className: 'm3d-grid-fade' }),
          h(
            'div',
            { className: 'm3d-view-label' },
            h('span', null, t('viewer.label')),
            h('b', null, model.title || '3D Model'),
          ),
          h(
            'div',
            { className: 'm3d-view-toolbar', role: 'toolbar' },
            h(
              'button',
              { type: 'button', className: 'm3d-vbtn', onClick: () => issueView('iso'), title: t('viewer.iso') },
              h(Icon, { name: 'cube', size: 13 }),
              t('viewer.iso'),
            ),
            h(
              'button',
              { type: 'button', className: 'm3d-vbtn', onClick: () => issueView('front'), title: t('viewer.front') },
              t('viewer.front'),
            ),
            h(
              'button',
              { type: 'button', className: 'm3d-vbtn', onClick: () => issueView('top'), title: t('viewer.top') },
              t('viewer.top'),
            ),
            h('span', { className: 'm3d-vsep' }),
            h(
              'button',
              {
                type: 'button',
                className: `m3d-vbtn ${wireframe ? 'active' : ''}`,
                onClick: () => setWireframe((value) => !value),
                title: t('viewer.wireframe'),
                'aria-pressed': wireframe,
              },
              h(Icon, { name: 'wire', size: 13 }),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'm3d-vbtn',
                onClick: () => issueView('reset'),
                title: t('viewer.reset'),
                'aria-label': t('viewer.reset'),
              },
              h(Icon, { name: 'reset', size: 13 }),
            ),
            h('span', { className: 'm3d-vsep' }),
            h(
              'a',
              { className: 'm3d-vbtn', href: `${model.stlUrl}?download=1`, download: 'part.stl', title: t('download.stl') },
              'STL',
            ),
            h(
              'a',
              { className: 'm3d-vbtn', href: `${model.stepUrl}?download=1`, download: 'part.step', title: t('download.step') },
              'STEP',
            ),
          ),
          h(
            'div',
            { className: 'm3d-view-footer' },
            h(
              'div',
              { className: 'm3d-view-hint' },
              h(Icon, { name: 'layers', size: 11 }),
              t('viewer.hint'),
            ),
            h(
              'div',
              { className: 'm3d-stats' },
              h('span', { className: 'm3d-stat' }, t('viewer.sizeShort'), h('b', null, sizeText(model.meta))),
              h('span', { className: 'm3d-stat' }, t('viewer.volumeShort'), h('b', null, `${volumeText(model.meta)} cm³`)),
              meshInfo
                ? h('span', { className: 'm3d-stat' }, t('viewer.triangles'), h('b', null, formatNumber(meshInfo.triangles, 0)))
                : null,
              h(
                'span',
                { className: `m3d-stat ${model.meta && model.meta.valid ? 'good' : 'bad'}` },
                model.meta && model.meta.valid ? t('viewer.valid') : t('viewer.invalid'),
              ),
            ),
          ),
        ),
      )
    }

    function SessionTypeMarker({ sessionId, useProjection }) {
      const preset = useProjection('agentPreset')
      React.useEffect(() => {
        if (preset === undefined) return undefined
        const value = preset === 'model3d' ? '1' : '0'
        document.body.dataset.model3dSession = value
        return () => {
          if (document.body.dataset.model3dSession === value) {
            delete document.body.dataset.model3dSession
          }
        }
      }, [preset, sessionId])
      return null
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(
          () => ctx.locale.register(NS, { zh: flattenDict(zh), en: flattenDict(en) }),
          'model3d-studio: dictionaries',
        )
        ctx.effect(() => {
          const tag = document.createElement('style')
          tag.dataset.model3dStudio = '1'
          tag.textContent = CSS
          document.head.append(tag)
          return () => tag.remove()
        }, 'model3d-studio: styles')
        const t = ctx.locale.bind(NS)
        ctx.slots.inject('conversation.session.header.utilities', () =>
          ctx.slots.register(
            {
              name: 'conversation.session.header.utilities',
              id: 'model3d-session-type',
              order: -1,
              locale: NS,
            },
            SessionTypeMarker,
          ),
        )
        ctx.slots.inject('conversation.view', () =>
          ctx.slots.register(
            {
              name: 'conversation.view',
              id: 'model3d-spec',
              order: 20,
              locale: NS,
              label: () => t('session.spec'),
            },
            SessionSpecView,
          ),
        )
        ctx.slots.inject('conversation.view', () =>
          ctx.slots.register(
            {
              name: 'conversation.view',
              id: 'model3d-model',
              order: 30,
              locale: NS,
              label: () => t('session.model'),
            },
            SessionModelView,
          ),
        )
      },
    }
  },
})
