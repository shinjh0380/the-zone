import { randomBytes } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import * as vscode from 'vscode'
import { csv, Trials } from './trials'

function html(webview: vscode.Webview, root: vscode.Uri) {
  const nonce = randomBytes(16).toString('hex')
  const resource = (file: string) => webview.asWebviewUri(vscode.Uri.joinPath(root, file))
  const body = readFileSync(vscode.Uri.joinPath(root, 'form.html').fsPath, 'utf8')
  return `<!doctype html>
<html lang="ko"><head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource}; script-src 'nonce-${nonce}'; form-action 'none'; base-uri 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="${resource('form.css')}">
<title>실험 기록</title></head>
<body>${body}<script nonce="${nonce}" src="${resource('form.js')}"></script></body></html>`
}

function editorPosition() {
  const editor = vscode.window.activeTextEditor
  const tab = vscode.window.tabGroups.activeTabGroup.activeTab
  if (!editor || !(tab?.input instanceof vscode.TabInputText)) return
  return { tab, document: editor.document, selections: editor.selections }
}

export function experiment(context: vscode.ExtensionContext) {
  const trials = new Trials(context.globalState)
  let current: vscode.WebviewPanel | undefined
  let origin: ReturnType<typeof editorPosition>
  let pending: Promise<void> | undefined
  let missedWrite = false

  function open() {
    if (!vscode.workspace.isTrusted || vscode.env.remoteName || vscode.env.uiKind !== vscode.UIKind.Desktop) {
      void vscode.window.showWarningMessage('로컬 VS Code의 신뢰할 수 있는 창에서 실험 기록을 열어 주세요.')
      return
    }
    if (!current?.active) origin = editorPosition()
    if (current) return current.reveal()

    const root = vscode.Uri.joinPath(context.extensionUri, 'out', 'experiment')
    const panel = vscode.window.createWebviewPanel(
      'theZone.experiment', 'The Zone · 실험 기록', vscode.ViewColumn.Active,
      { enableScripts: true, enableCommandUris: false, localResourceRoots: [root], retainContextWhenHidden: true }
    )
    current = panel
    const reply = (message: object) => {
      if (current === panel) void panel.webview.postMessage(message)
    }

    async function closeAndRestore(saved: boolean) {
      const target = panel.active ? origin : undefined
      panel.dispose()
      if (!target || target.document.isClosed) return
      const group = vscode.window.tabGroups.all.find(group => group.tabs.includes(target.tab))
      if (!group) return
      try {
        const editor = await vscode.window.showTextDocument(target.document, { viewColumn: group.viewColumn })
        editor.selections = target.selections
        editor.revealRange(editor.selection, vscode.TextEditorRevealType.InCenterIfOutsideViewport)
      } catch {
        const prefix = saved ? '기록을 저장했지만 ' : ''
        vscode.window.setStatusBarMessage(prefix + '원래 편집기로 돌아가지 못했습니다.', 4000)
      }
    }

    async function handle(message: Record<string, unknown>) {
      const { type } = message
      if (type === 'close') return closeAndRestore(false)
      if (type === 'ready') {
        reply({ type: 'init', rows: trials.read() })
        if (missedWrite) {
          reply({ type: 'error', text: '이전 탭에서 요청한 변경을 저장하지 못했습니다. 기록을 확인해 주세요.' })
          missedWrite = false
        }
        return
      }
      if (type === 'export') {
        const data = csv(trials.read())
        const uri = await vscode.window.showSaveDialog({
          defaultUri: vscode.Uri.file(join(homedir(), 'the-zone-pilot.csv')),
          filters: { CSV: ['csv'] }
        })
        if (!uri || current !== panel) return reply({ type: 'cancel' })
        if (uri.scheme !== 'file' || !uri.fsPath.toLowerCase().endsWith('.csv')) {
          throw new Error('로컬 CSV 파일을 선택해 주세요.')
        }
        try {
          await vscode.workspace.fs.writeFile(uri, Buffer.from(data, 'utf8'))
        } catch {
          throw new Error('CSV를 저장하지 못했습니다. 저장 위치를 확인해 주세요.')
        }
        return reply({ type: 'exported' })
      }
      if (type !== 'append' && type !== 'undo' && type !== 'erase') return
      if (type !== 'append') {
        const erase = type === 'erase'
        const label = erase ? '전체 삭제' : '되돌리기'
        const answer = await vscode.window.showWarningMessage(
          erase ? '이 VS Code 프로필의 실험 기록을 모두 삭제할까요? 복귀 카드는 유지됩니다.'
            : '마지막 기록 한 건을 지우고 그 차례로 돌아갈까요?',
          { modal: true }, label)
        if (answer !== label || current !== panel) return reply({ type: 'cancel' })
      }
      const rows = await trials.change(type, message.previous, message.row)
      if (type === 'append' && !('skip' in rows[rows.length - 1]) && current === panel) {
        return closeAndRestore(true)
      }
      reply({ type: 'saved', rows })
    }

    const listener = panel.webview.onDidReceiveMessage(async (message: unknown) => {
      if (!message || typeof message !== 'object' || !('type' in message)) return
      if (pending && message.type !== 'ready') return
      if (pending) await pending
      if (current !== panel) return
      pending = handle(message).catch(error => {
        if (current !== panel && (message.type === 'append' || message.type === 'undo' || message.type === 'erase')) {
          missedWrite = true
          return
        }
        reply({ type: 'error', text: error.message })
      }).finally(() => { pending = undefined })
    })
    panel.onDidDispose(() => {
      listener.dispose()
      if (current === panel) {
        current = undefined
        origin = undefined
      }
    })
    panel.webview.html = html(panel.webview, root)
  }

  return { open, dispose: () => current?.dispose() }
}
