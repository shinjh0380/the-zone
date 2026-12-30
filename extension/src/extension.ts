import * as vscode from 'vscode'
import { openPanel, Intent, Storage } from './panel'
import { experiment } from './experiment'

function folder() {
  const { workspaceFolders, workspaceFile, isTrusted } = vscode.workspace
  if (vscode.env.uiKind !== vscode.UIKind.Desktop || vscode.env.remoteName ||
      !isTrusted || workspaceFile || workspaceFolders?.length !== 1) return
  const uri = workspaceFolders[0].uri
  return uri.scheme === 'file' ? uri.toString() : undefined
}

export function activate(context: vscode.ExtensionContext) {
  const storage = new Storage(context.workspaceState)
  const controller = commands(storage, folder, (id, intent) =>
    openPanel(context.extensionUri, storage, id, intent, folder))
  const log = experiment(context)
  context.subscriptions.push(
    vscode.commands.registerCommand('theZone.pause', () => controller.invoke('pause')),
    vscode.commands.registerCommand('theZone.resume', () => controller.invoke('resume')),
    vscode.commands.registerCommand('theZone.experiment', log.open),
    log,
    controller
  )
}

export function commands(storage: Storage, getFolder: typeof folder,
                         open: (id: string, intent: Intent) => ReturnType<typeof openPanel>) {
  let current: ReturnType<typeof openPanel> | undefined

  async function invoke(intent: Intent) {
    if (!current && storage.pending) await storage.pending
    const id = getFolder()
    if (current && current.id !== id) current.panel.dispose()
    if (!id) {
      void vscode.window.showWarningMessage('로컬 폴더 하나를 열어 주세요')
      return
    }
    if (current) {
      current.panel.reveal()
      if (!storage.pending) current.invoke(intent)
      return
    }
    const session = open(id, intent)
    current = session
    session.panel.onDidDispose(() => {
      if (current === session) current = undefined
    })
  }

  return { invoke, dispose: () => current?.panel.dispose() }
}
