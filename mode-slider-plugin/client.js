window.__ModuleLoader__.load({
  id: '@local/agent-preset-slider',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const {
      Fragment, useEffect, useId, useRef, useState, useSyncExternalStore,
    } = React

    const NS = 'agentPresetSlider'
    const PRESET_SETTINGS_NS = 'agent-preset-registry'
    const UI_SETTINGS_NS = 'ui-settings'
    const SEAT_PRIORITY = -100

    const BUILTIN_COPY = {
      standard: { name: 'presetStandardName', description: 'presetStandardDescription' },
      chat: { name: 'presetChatName', description: 'presetChatDescription' },
      ptc: { name: 'presetPtcName', description: 'presetPtcDescription' },
      minimal: { name: 'presetMinimalName', description: 'presetMinimalDescription' },
      cordis: { name: 'presetCordisName', description: 'presetCordisDescription' },
    }

    const zh = {
      modeSlider: '工作模式',
      switchRefused: '无法切换到「{name}」：{reason}',
      loadRefused: '无法加载工作模式：{reason}',
      unknownError: '未知错误',
      noDescription: '暂无描述。',
      presetStandardName: '标准模式',
      presetStandardDescription: '处理代码、文件和资料，适合大多数任务。Agent 会按需使用检索、编辑和终端等工具。',
      presetChatName: '聊天模式',
      presetChatDescription: '接近 DeepSeek 网页端的对话体验：按需联网搜索、阅读链接后作答。不读写文件，也不运行命令。',
      presetPtcName: 'PTC 模式',
      presetPtcDescription: '包含标准模式的所有能力，更适合批量调用工具，并对结果进行筛选、整理、去重、统计或汇总的任务。',
      presetMinimalName: '极简模式',
      presetMinimalDescription: 'Agent 使用终端和图片读取工具，并支持上下文压缩，适合测试和对比其基础表现。',
      presetCordisName: '创造模式',
      presetCordisDescription: '用对话定制 DSH：让 Agent 编写插件，添加新功能或界面；也能组合工具和提示词，创建自己的模式。',
    }

    const en = {
      modeSlider: 'Work mode',
      switchRefused: 'Could not switch to {name}: {reason}',
      loadRefused: 'Could not load work modes: {reason}',
      unknownError: 'Unknown error',
      noDescription: 'No description.',
      presetStandardName: 'Standard mode',
      presetStandardDescription: 'Work with code, files, and information. Suitable for most tasks, with search, editing, terminal commands, and other tools available as needed.',
      presetChatName: 'Chat mode',
      presetChatDescription: 'A conversation close to DeepSeek Chat on the web. It searches the web and reads links as needed, and does not read or change files or run commands.',
      presetPtcName: 'PTC mode',
      presetPtcDescription: 'Includes all Standard mode capabilities. Better suited to tasks that call tools in batches and then filter, organize, deduplicate, count, or summarize the results.',
      presetMinimalName: 'Minimal mode',
      presetMinimalDescription: 'The agent uses a terminal and image reading, with context compaction. Useful for testing and comparing its basic performance.',
      presetCordisName: 'Creator mode',
      presetCordisDescription: 'Customize DSH through conversation. Let the agent write plugins that add features or UI, or combine tools and prompts to create your own mode.',
    }

    const STYLE_TEXT = `
.dsh-agent-preset-slider-root {
  --_dsh-ps-count: var(--dsh-ps-count, 3);
  --_dsh-ps-surface: var(--dsw-alias-bg-base);
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 0 1 auto;
  width: clamp(252px, calc(var(--_dsh-ps-count) * 112px), 468px);
  max-width: 100%;
  min-width: 196px;
  box-sizing: border-box;
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  user-select: none;
  -webkit-user-select: none;
}
.dsh-agent-preset-slider-root[data-variant='composer'] {
  --_dsh-ps-surface: var(--dsw-specific-input-major, var(--dsw-alias-bg-base));
  width: clamp(208px, calc(var(--_dsh-ps-count) * 86px), 360px);
  min-width: 180px;
}
.dsh-agent-preset-slider-rail {
  position: relative;
  flex: none;
  width: 100%;
  height: 34px;
  border-radius: 999px;
  corner-shape: round;
  outline: none;
  cursor: grab;
  touch-action: none;
}
.dsh-agent-preset-slider-root[data-variant='composer'] .dsh-agent-preset-slider-rail {
  height: 28px;
}
.dsh-agent-preset-slider-rail[aria-disabled='true'] {
  cursor: default;
}
.dsh-agent-preset-slider-rail:active {
  cursor: grabbing;
}
.dsh-agent-preset-slider-rail:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 3px;
}
.dsh-agent-preset-slider-track {
  position: absolute;
  top: 50%;
  height: 2px;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsw-alias-border-l1);
  transform: translateY(-50%);
  pointer-events: none;
}
.dsh-agent-preset-slider-stop {
  position: absolute;
  top: 50%;
  width: 8px;
  height: 8px;
  box-sizing: border-box;
  border: 1.5px solid var(--dsw-alias-border-l2);
  border-radius: 50%;
  corner-shape: round;
  background: var(--_dsh-ps-surface);
  transform: translate(-50%, -50%);
  pointer-events: none;
  transition: border-color 150ms ease;
}
.dsh-agent-preset-slider-root[data-variant='composer'] .dsh-agent-preset-slider-stop {
  width: 7px;
  height: 7px;
}
.dsh-agent-preset-slider-thumb {
  position: absolute;
  top: 50%;
  z-index: 1;
  width: 20px;
  height: 20px;
  box-sizing: border-box;
  border: 2px solid var(--dsw-alias-state-business-primary);
  border-radius: 50%;
  corner-shape: round;
  background: var(--_dsh-ps-surface);
  transform: translate(-50%, -50%);
  pointer-events: none;
  transition:
    left 180ms cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 150ms ease,
    border-color 150ms ease,
    opacity 150ms ease;
}
.dsh-agent-preset-slider-root[data-variant='composer'] .dsh-agent-preset-slider-thumb {
  width: 18px;
  height: 18px;
}
.dsh-agent-preset-slider-thumb[data-dragging='true'] {
  transition: none;
}
@media (hover: hover) {
  .dsh-agent-preset-slider-rail:hover .dsh-agent-preset-slider-thumb {
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);
  }
}
.dsh-agent-preset-slider-root[data-busy='true'] .dsh-agent-preset-slider-thumb {
  opacity: 0.6;
}
.dsh-agent-preset-slider-labels {
  display: grid;
  grid-template-columns: repeat(var(--_dsh-ps-count), minmax(0, 1fr));
  align-items: start;
  width: 100%;
  margin-top: 1px;
}
.dsh-agent-preset-slider-label {
  min-width: 0;
  padding: 2px 2px;
  border: 0;
  border-radius: 6px;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  transition: color 150ms ease;
}
.dsh-agent-preset-slider-root[data-variant='composer'] .dsh-agent-preset-slider-label {
  padding: 1px 1px;
  font-size: 12px;
  line-height: 18px;
}
.dsh-agent-preset-slider-label[aria-pressed='true'] {
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
}
@media (hover: hover) {
  .dsh-agent-preset-slider-label:not(:disabled):hover {
    color: var(--dsw-alias-label-primary);
  }
}
.dsh-agent-preset-slider-label:disabled {
  cursor: default;
}
.dsh-agent-preset-slider-error {
  margin-top: 2px;
  padding: 0 2px;
  color: var(--dsw-alias-state-error-primary);
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  overflow-wrap: anywhere;
}
.dsh-agent-preset-slider-load-error {
  display: inline-block;
  max-width: 100%;
  padding: 2px 4px;
  color: var(--dsw-alias-state-error-primary);
  font-size: 12px;
  line-height: 16px;
  overflow-wrap: anywhere;
}
.dsh-agent-preset-slider-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  border: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
.dsh-agent-preset-slider-single {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 8px;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
}
.dsh-agent-preset-slider-single-mark {
  flex: none;
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid var(--dsw-alias-state-business-primary);
  border-radius: 50%;
  corner-shape: round;
}
@media (prefers-reduced-motion: reduce) {
  .dsh-agent-preset-slider-thumb,
  .dsh-agent-preset-slider-label,
  .dsh-agent-preset-slider-stop {
    transition: none;
  }
}
`

    function errorText(error) {
      if (error && typeof error === 'object' && typeof error.message === 'string') return error.message
      if (error === undefined || error === null) return ''
      return String(error)
    }

    function refusalReason(result) {
      const failure = result && result.error
      if (failure && failure.details && typeof failure.details.reason === 'string') return failure.details.reason
      return errorText(failure)
    }

    function createStore(initial) {
      let state = initial
      const listeners = new Set()
      return {
        getSnapshot: () => state,
        subscribe: (listener) => {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        set: (patch) => {
          state = { ...state, ...patch }
          for (const listener of [...listeners]) listener()
        },
      }
    }

    function isCodingToolsPreset(option) {
      return option.name === undefined && (option.id === 'ptc' || option.id === 'minimal')
    }

    function readConfigForms(ctx) {
      try {
        return ctx.configForms ?? (typeof ctx.get === 'function' ? ctx.get('configForms') : undefined)
      } catch (_) {
        return undefined
      }
    }

    function developerToolsEnabled(ctx) {
      try {
        const settings = readConfigForms(ctx)?.get?.(UI_SETTINGS_NS)
        const value = settings?.getSnapshot?.().value
        return value?.enabled !== false
      } catch (_) {
        return true
      }
    }

    function offeredOptions(healthy, devtools) {
      return healthy.filter(option => devtools || !isCodingToolsPreset(option))
    }

    function defaultOptionId(options) {
      const chosen = options.find(option => option.isDefault) ?? options[0]
      return chosen === undefined ? '' : chosen.id
    }

    function presetText(option, t) {
      const keys = BUILTIN_COPY[option.id]
      if (option.name === undefined && keys !== undefined) {
        return { name: t(keys.name), description: t(keys.description) }
      }
      return { name: option.name ?? option.id, description: option.description }
    }

    function createController(ctx) {
      const store = createStore({
        status: 'idle',
        options: [],
        loadError: null,
        switchError: null,
        busy: false,
        pending: null,
        stageId: undefined,
        selectedBySession: {},
        composedBySession: {},
      })
      let disposed = false
      let busy = false
      let loadGeneration = 0
      const composedRequested = new Set()

      const getState = () => store.getSnapshot()
      const set = (patch) => { if (!disposed) store.set(patch) }

      async function load() {
        const generation = ++loadGeneration
        const before = getState()
        if (before.status === 'idle' || before.status === 'error') {
          set({ status: 'loading', loadError: null })
        }
        let result
        try {
          result = await ctx.remote.agentPresets.list()
        } catch (error) {
          if (disposed || generation !== loadGeneration) return
          const message = errorText(error)
          set({
            status: getState().options.length > 0 ? 'ready' : 'error',
            loadError: message || null,
          })
          return
        }
        if (disposed || generation !== loadGeneration) return
        if (!result || result.ok !== true) {
          const failure = result && result.error
          if (failure && failure.code === 'gateway/invocation-unavailable') {
            set({ status: 'unavailable', options: [], loadError: null, stageId: undefined })
            return
          }
          set({
            status: getState().options.length > 0 ? 'ready' : 'error',
            loadError: errorText(failure) || null,
          })
          return
        }
        const healthy = (result.value?.presets ?? [])
          .filter(preset => preset.broken === undefined)
          .map(preset => ({
            id: preset.id,
            isDefault: preset.isDefault === true,
            ...(preset.name === undefined ? {} : { name: preset.name }),
            ...(preset.description === undefined ? {} : { description: preset.description }),
          }))
        const devtools = developerToolsEnabled(ctx)
        const options = offeredOptions(healthy, devtools)
        let stageId = getState().stageId
        if (stageId !== undefined && !options.some(option => option.id === stageId)) stageId = undefined
        set({
          status: options.length > 0 ? 'ready' : 'unavailable',
          options,
          loadError: null,
          stageId,
        })
        void applyStage()
      }

      function handleSessions() {
        if (disposed) return
        const state = getState()
        const byId = ctx.sessions.list.getSnapshot().byId ?? {}
        let changed = false
        const overrides = { ...state.selectedBySession }
        for (const [sessionId, chosen] of Object.entries(state.selectedBySession)) {
          const recorded = byId[sessionId]?.projectionValues?.agentPreset
          if (recorded === chosen) {
            delete overrides[sessionId]
            changed = true
          }
        }
        if (changed) set({ selectedBySession: overrides })
        void applyStage()
      }

      function handleConnectionReset() {
        composedRequested.clear()
        void load()
      }

      async function ensureComposed(sessionId) {
        if (disposed || composedRequested.has(sessionId)) return
        composedRequested.add(sessionId)
        try {
          const result = await ctx.remote.agentPresets.composed(sessionId)
          if (disposed) return
          if (result?.ok === true && typeof result.value === 'string') {
            const current = getState()
            if (current.composedBySession[sessionId] !== result.value) {
              set({ composedBySession: { ...current.composedBySession, [sessionId]: result.value } })
            }
          } else if (result?.ok !== true) {
            composedRequested.delete(sessionId)
          }
        } catch (_) {
          composedRequested.delete(sessionId)
        }
      }

      async function commit(sessionId, id, fromStage) {
        if (busy || disposed) return
        busy = true
        set({ busy: true, switchError: null, pending: { sessionId, id } })
        let result
        try {
          result = await ctx.remote.agentPresets.select(sessionId, id)
        } catch (error) {
          result = { ok: false, error: { message: errorText(error) } }
        }
        busy = false
        if (disposed) return
        const current = getState()
        if (result && result.ok === true) {
          const chosen = result.value
          const recorded = ctx.sessions.list.getSnapshot().byId?.[sessionId]?.projectionValues?.agentPreset
          const overrides = { ...current.selectedBySession }
          if (recorded === chosen) delete overrides[sessionId]
          else overrides[sessionId] = chosen
          const patch = { busy: false, pending: null, switchError: null, selectedBySession: overrides }
          if (fromStage && current.stageId === id) patch.stageId = undefined
          set(patch)
        } else {
          const patch = {
            busy: false,
            pending: null,
            switchError: {
              optionId: id,
              sessionId,
              reason: refusalReason(result) || errorText(result && result.error),
            },
          }
          if (fromStage && current.stageId === id) patch.stageId = undefined
          set(patch)
        }
      }

      async function applyStage() {
        if (busy || disposed) return
        const stageId = getState().stageId
        if (stageId === undefined) return
        const byId = ctx.sessions.list.getSnapshot().byId ?? {}
        const blanks = Object.values(byId).filter(summary =>
          summary.blank === true && (summary.retainedBy?.mainView ?? 0) > 0)
        if (blanks.length === 0) return
        const target = blanks.find(summary => summary.projectionValues?.agentPreset !== stageId)
        if (target === undefined) {
          set({ stageId: undefined })
          return
        }
        await commit(target.id, stageId, true)
      }

      function select(sessionId, id) {
        if (busy || disposed) return
        if (!getState().options.some(option => option.id === id)) return
        const summary = sessionId === undefined
          ? undefined
          : ctx.sessions.list.getSnapshot().byId?.[sessionId]
        if (summary !== undefined && summary.blank === false) {
          if (summary.projectionValues?.agentPresetSelectable !== true) return
          void commit(sessionId, id, false)
          return
        }
        set({ stageId: id, switchError: null })
        void applyStage()
      }

      function dispose() {
        disposed = true
      }

      function dismissSwitchError(error) {
        if (getState().switchError === error) set({ switchError: null })
      }

      return {
        store,
        load,
        handleSessions,
        handleConnectionReset,
        ensureComposed,
        select,
        dismissSwitchError,
        dispose,
      }
    }

    function SliderStyle() {
      return h('style', { 'data-dsh-plugin': '@local/agent-preset-slider' }, STYLE_TEXT)
    }

    function positionFor(clientX, rect, count) {
      const start = rect.left + rect.width * (0.5 / count)
      const end = rect.left + rect.width * (1 - 0.5 / count)
      const x = Math.min(Math.max(clientX, start), end)
      const span = end - start
      const index = span <= 0 || count <= 1 ? 0 : Math.round(((x - start) / span) * (count - 1))
      return {
        pct: rect.width <= 0 ? 0 : ((x - rect.left) / rect.width) * 100,
        index: Math.min(count - 1, Math.max(0, index)),
      }
    }

    function PresetSliderSeat(props) {
      const {
        controller, variant = 'hero', sessionId, useSessions, useSessionRetainInfo, t,
      } = props
      const snapshot = useSyncExternalStore(controller.store.subscribe, controller.store.getSnapshot)
      const summary = useSessions(state =>
        sessionId === undefined ? undefined : state.byId?.[sessionId])
      const inMain = useSessionRetainInfo(info =>
        variant === 'hero'
          ? sessionId === undefined || (info?.retainedBy?.mainView ?? 0) > 0
          : (info?.retainedBy?.mainView ?? 0) > 0)
      const composerOffered = useSessions(state => {
        if (variant !== 'composer' || sessionId === undefined) return false
        const values = state.byId?.[sessionId]?.projectionValues
        return values?.sessionListMetadata?.blank === false && values.agentPresetSelectable === true
      })
      const visible = inMain && (variant === 'hero' || composerOffered)
      const recorded = summary?.projectionValues?.agentPreset

      useEffect(() => {
        if (visible) void controller.load()
      }, [visible, controller])

      useEffect(() => {
        if (visible && sessionId !== undefined && typeof recorded !== 'string') {
          void controller.ensureComposed(sessionId)
        }
      }, [visible, sessionId, recorded, controller])

      useEffect(() => {
        const error = snapshot.switchError
        if (!visible || error === null || error === undefined) return
        const timer = window.setTimeout(() => { controller.dismissSwitchError(error) }, 8000)
        return () => { window.clearTimeout(timer) }
      }, [visible, snapshot.switchError, controller])

      const railRef = useRef(null)
      const dragRef = useRef(null)
      const [drag, setDrag] = useState(null)
      const descriptionId = useId()

      if (!visible) return null

      const options = snapshot.options
      const count = options.length
      const optionTexts = options.map(option => presetText(option, t))

      if (count === 0) {
        if (snapshot.status === 'error' && snapshot.loadError) {
          return h(Fragment, null,
            h(SliderStyle),
            h('div', { className: 'dsh-agent-preset-slider-load-error', role: 'alert' },
              t('loadRefused', { reason: snapshot.loadError })))
        }
        return null
      }

      if (count === 1) {
        return h(Fragment, null,
          h(SliderStyle),
          h('div', {
            className: 'dsh-agent-preset-slider-single',
            title: optionTexts[0].description ?? t('noDescription'),
            'data-dsh-agent-preset-slider': '',
            'data-variant': variant,
            'data-mode': options[0].id,
          },
          h('span', { className: 'dsh-agent-preset-slider-single-mark', 'aria-hidden': true }),
          h('span', null, optionTexts[0].name)))
      }

      const stageForThisSeat = summary === undefined || summary.blank === true
        ? snapshot.stageId
        : undefined
      const selectedOverride = sessionId === undefined
        ? undefined
        : snapshot.selectedBySession[sessionId]
      const pendingChoice = snapshot.pending !== null
        && snapshot.pending !== undefined
        && sessionId !== undefined
        && snapshot.pending.sessionId === sessionId
        ? snapshot.pending.id
        : undefined
      const composed = sessionId === undefined
        ? undefined
        : snapshot.composedBySession[sessionId]
      const currentId = stageForThisSeat
        ?? pendingChoice
        ?? selectedOverride
        ?? (typeof recorded === 'string' ? recorded : undefined)
        ?? composed
        ?? defaultOptionId(options)
      let activeIndex = options.findIndex(option => option.id === currentId)
      if (activeIndex < 0) {
        activeIndex = options.findIndex(option => option.isDefault)
        if (activeIndex < 0) activeIndex = 0
      }
      const requestedDisplayIndex = drag ? drag.index : activeIndex
      const displayIndex = Math.min(count - 1, Math.max(0, requestedDisplayIndex))
      const disabled = snapshot.busy
      const displayPct = drag ? drag.pct : ((displayIndex + 0.5) / count) * 100

      let message = null
      if (snapshot.switchError) {
        const failed = options.find(option => option.id === snapshot.switchError.optionId)
        const failedName = failed === undefined
          ? snapshot.switchError.optionId
          : presetText(failed, t).name
        message = t('switchRefused', {
          name: failedName,
          reason: snapshot.switchError.reason || t('unknownError'),
        })
      } else if (snapshot.status === 'error' && snapshot.loadError) {
        message = t('loadRefused', { reason: snapshot.loadError })
      }

      function commitIndex(index) {
        if (disabled) return
        const option = options[index]
        if (option === undefined || option.id === currentId) return
        controller.select(sessionId, option.id)
      }

      function clearDrag() {
        dragRef.current = null
        setDrag(null)
      }

      function onPointerDown(event) {
        if (disabled || event.button !== 0) return
        const node = railRef.current
        if (node === null) return
        const rect = node.getBoundingClientRect()
        if (rect.width <= 0) return
        event.preventDefault()
        const position = positionFor(event.clientX, rect, count)
        const next = { pointerId: event.pointerId, pct: position.pct, index: position.index }
        dragRef.current = next
        setDrag(next)
        try { node.setPointerCapture(event.pointerId) } catch (_) { /* pointer capture is optional */ }
        try { node.focus({ preventScroll: true }) } catch (_) { node.focus() }
      }

      function onPointerMove(event) {
        const current = dragRef.current
        if (current === null || current.pointerId !== event.pointerId) return
        const node = railRef.current
        if (node === null) return
        const rect = node.getBoundingClientRect()
        if (rect.width <= 0) return
        const position = positionFor(event.clientX, rect, count)
        const next = { pointerId: current.pointerId, pct: position.pct, index: position.index }
        dragRef.current = next
        setDrag(next)
      }

      function finishPointer(event, shouldCommit) {
        const current = dragRef.current
        if (current === null || current.pointerId !== event.pointerId) return
        dragRef.current = null
        setDrag(null)
        const node = railRef.current
        try {
          if (node !== null && node.hasPointerCapture(event.pointerId)) node.releasePointerCapture(event.pointerId)
        } catch (_) { /* pointer capture may already be released */ }
        if (shouldCommit) commitIndex(current.index)
      }

      function onLostPointerCapture(event) {
        if (dragRef.current !== null && dragRef.current.pointerId === event.pointerId) clearDrag()
      }

      function onKeyDown(event) {
        if (disabled || event.altKey || event.ctrlKey || event.metaKey) return
        let next = null
        switch (event.key) {
          case 'ArrowRight':
          case 'ArrowUp':
            next = Math.min(count - 1, activeIndex + 1)
            break
          case 'ArrowLeft':
          case 'ArrowDown':
            next = Math.max(0, activeIndex - 1)
            break
          case 'Home':
            next = 0
            break
          case 'End':
            next = count - 1
            break
          case 'PageUp':
            next = Math.min(count - 1, activeIndex + 1)
            break
          case 'PageDown':
            next = Math.max(0, activeIndex - 1)
            break
          default:
            return
        }
        event.preventDefault()
        if (next !== activeIndex) commitIndex(next)
      }

      const track = h('span', {
        className: 'dsh-agent-preset-slider-track',
        style: { left: `${50 / count}%`, right: `${50 / count}%` },
        'aria-hidden': true,
      })
      const dots = options.map((option, index) => index === displayIndex
        ? null
        : h('span', {
          key: `dot-${option.id}`,
          className: 'dsh-agent-preset-slider-stop',
          style: { left: `${((index + 0.5) / count) * 100}%` },
          'aria-hidden': true,
        }))
      const thumb = h('span', {
        className: 'dsh-agent-preset-slider-thumb',
        style: { left: `${displayPct}%` },
        'data-dragging': drag !== null ? 'true' : 'false',
        'aria-hidden': true,
      })

      const rail = h('div', {
        ref: railRef,
        className: 'dsh-agent-preset-slider-rail',
        role: 'slider',
        tabIndex: disabled ? -1 : 0,
        'aria-label': t('modeSlider'),
        'aria-describedby': descriptionId,
        'aria-orientation': 'horizontal',
        'aria-valuemin': 0,
        'aria-valuemax': count - 1,
        'aria-valuenow': displayIndex,
        'aria-valuetext': optionTexts[displayIndex].name,
        'aria-disabled': disabled ? 'true' : undefined,
        'aria-busy': snapshot.busy ? 'true' : undefined,
        title: optionTexts[displayIndex].description ?? t('noDescription'),
        onPointerDown,
        onPointerMove,
        onPointerUp: event => finishPointer(event, true),
        onPointerCancel: event => finishPointer(event, false),
        onLostPointerCapture,
        onKeyDown,
      }, track, dots, thumb)

      const labels = h('div', {
        className: 'dsh-agent-preset-slider-labels',
        role: 'group',
        'aria-label': t('modeSlider'),
      }, options.map((option, index) => h('button', {
        key: option.id,
        type: 'button',
        className: 'dsh-agent-preset-slider-label',
        tabIndex: -1,
        disabled,
        'aria-pressed': index === displayIndex ? 'true' : 'false',
        title: optionTexts[index].description ?? t('noDescription'),
        onClick: () => { commitIndex(index) },
      }, optionTexts[index].name)))

      const error = message === null
        ? null
        : h('div', {
          className: 'dsh-agent-preset-slider-error',
          role: 'alert',
        }, message)

      return h(Fragment, null,
        h(SliderStyle),
        h('div', {
          className: 'dsh-agent-preset-slider-root',
          'data-dsh-agent-preset-slider': '',
          'data-variant': variant,
          'data-mode': options[displayIndex].id,
          'data-busy': snapshot.busy ? 'true' : 'false',
          'aria-busy': snapshot.busy ? 'true' : undefined,
          style: { '--dsh-ps-count': String(count) },
        },
        rail,
        h('span', {
          id: descriptionId,
          className: 'dsh-agent-preset-slider-sr',
        }, optionTexts[displayIndex].description ?? t('noDescription')),
        labels,
        error))
    }

    function apply(ctx) {
      const controller = createController(ctx)
      const heroFace = { controller, variant: 'hero' }
      const composerFace = { controller, variant: 'composer' }

      ctx.effect(() => () => controller.dispose(), 'ui-agent-preset-slider: controller')
      ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'ui-agent-preset-slider: dictionaries')

      ctx.effect(() => {
        const disposers = [ctx.sessions.list.subscribe(() => { controller.handleSessions() })]
        const forms = readConfigForms(ctx)
        for (const namespace of [UI_SETTINGS_NS, PRESET_SETTINGS_NS]) {
          try {
            const form = forms?.get?.(namespace)
            if (typeof form?.subscribe === 'function') {
              disposers.push(form.subscribe(() => { void controller.load() }))
            }
          } catch (_) { /* settings forms are optional */ }
        }
        try {
          if (typeof ctx.remote?.$on === 'function') {
            disposers.push(ctx.remote.$on('settings/document-updated', (namespace) => {
              if (namespace === UI_SETTINGS_NS || namespace === PRESET_SETTINGS_NS) void controller.load()
            }))
          }
        } catch (_) { /* event allow-list varies across builds */ }
        try {
          if (typeof ctx.on === 'function') {
            disposers.push(ctx.on('connection/reset', () => { controller.handleConnectionReset() }))
          }
        } catch (_) { /* connection events are optional */ }
        return () => {
          for (const dispose of disposers) {
            try { dispose() } catch (_) { /* already disposed */ }
          }
        }
      }, 'ui-agent-preset-slider: refresh subscriptions')

      ctx.effect(() => {
        const offHero = ctx.slots.register({
          name: 'conversation.hero.agentPreset',
          priority: SEAT_PRIORITY,
          locale: NS,
          inject: () => heroFace,
        }, PresetSliderSeat)
        const offComposer = ctx.slots.register({
          name: 'conversation.input.left',
          id: 'agent-preset',
          priority: SEAT_PRIORITY,
          locale: NS,
          inject: () => composerFace,
        }, PresetSliderSeat)
        return () => {
          offHero()
          offComposer()
        }
      }, 'ui-agent-preset-slider: slider seats')

      void controller.load()
    }

    return {
      inject: ['slots', 'sessions', 'locale', 'remote', 'remote.agentPresets', 'configForms'],
      apply,
    }
  },
})
