import * as vscode from 'vscode'
import { CardV1, change, key, readCard } from './card'
import { html } from './html'

export type Intent = 'pause' | 'resume'

export class Storage {
  pending?: Promise<void>
  // Memento can expose an attempted value before update resolves.
  private fallback?: CardV1 | null

  constructor(private state: Pick<vscode.Memento, 'get' | 'update'>) {}

  read() {
    if (this.fallback !== undefined) return this.fallback
    return readCard(this.state.get<unknown>(key))
  }

  async write(card: CardV1 | undefined) {
    this.fallback = this.read()
    await this.state.update(key, card)
    this.fallback = undefined
  }
}

export function openPanel(uri: vscode.Uri, storage: Storage, id: string, intent: Intent,
                          folder: () => string | undefined) {
  const media = vscode.Uri.joinPath(uri, 'media')
  const panel = vscode.window.createWebviewPanel(
    'theZone.returnCard', 'The Zone · 복귀 카드', vscode.ViewColumn.Active,
    { retainContextWhenHidden: true, enableScripts: true, enableCommandUris: false,
      localResourceRoots: [media] }
  )
  const invoke = connect(panel, storage, intent, () => folder() === id)
  panel.webview.html = html(panel.webview, media)
  return { id, panel, invoke }
}

export function connect(panel: vscode.WebviewPanel, storage: Storage, intent: Intent,
                        supported: () => boolean) {
  const { webview } = panel
  let disposed = false
  let ready = false
  let queuedPause = false
  let card: CardV1 | null

  function invoke(next: Intent) {
    if (ready) void webview.postMessage({ type: 'invoke', intent: next })
    else if (next === 'pause') queuedPause = true
  }

  async function close() {
    const group = vscode.window.tabGroups.activeTabGroup
    const tab = group.activeTab
    if (!panel.active || !tab || !(tab.input instanceof vscode.TabInputWebview) ||
        tab.label !== panel.title || group.viewColumn !== panel.viewColumn) {
      panel.dispose()
      return
    }
    const closed = await vscode.window.tabGroups.close(tab, false)
    const active = vscode.window.tabGroups.activeTabGroup
    if (closed && active.viewColumn === group.viewColumn &&
        active.activeTab?.input instanceof vscode.TabInputText) {
      await vscode.commands.executeCommand('workbench.action.focusActiveEditorGroup')
    }
  }

  const listener = webview.onDidReceiveMessage(async (message: unknown) => {
    if (disposed || !message || typeof message !== 'object' ||
        !('type' in message)) return
    const count = Object.keys(message).length
    const { type } = message
    if (type === 'save' ? count !== 3 || !('evidence' in message) || !('nextCheck' in message)
      : count !== 1) return
    if (storage.pending) {
      if (type !== 'ready') return
      await storage.pending
      if (disposed) return
    }
    if (!supported()) {
      panel.dispose()
      void vscode.window.showWarningMessage('로컬 폴더 하나를 열어 주세요')
      return
    }
    if (type === 'ready') {
      try {
        if (!ready) card = storage.read()
      } catch {
        panel.dispose()
        void vscode.window.showErrorMessage('기존 카드를 읽을 수 없어 변경하지 않았습니다')
        return
      }
      ready = true
      void webview.postMessage({ type: 'init', intent, card })
      if (queuedPause) invoke('pause')
      queuedPause = false
      return
    }
    if (!ready) return
    if (type === 'close') return close()
    let next: CardV1 | undefined
    if (type === 'save' && 'evidence' in message && 'nextCheck' in message) {
      const result = change(card, message.evidence, message.nextCheck)
      if (typeof result === 'string') {
        void webview.postMessage({ type: 'error', code: result })
        return
      }
      if (result === card) return close()
      next = result
    } else if (type !== 'delete' || !card) return

    storage.pending = storage.write(next).then(() => {
      if (!disposed) return close()
    }, () => {
      if (disposed) {
        void vscode.window.showErrorMessage(next ? '저장하지 못했습니다' : '삭제하지 못했습니다')
      } else {
        void webview.postMessage({ type: 'error', code: next ? 'saveFailed' : 'deleteFailed' })
      }
    }).finally(() => { storage.pending = undefined })
  })
  panel.onDidDispose(() => {
    disposed = true
    listener.dispose()
  })
  return invoke
}
