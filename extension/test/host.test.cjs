const assert = require('node:assert/strict')
const vscode = require('vscode')

const panels = () => vscode.window.tabGroups.all.flatMap(group => group.tabs)
  .filter(tab => tab.label === 'The Zone · 복귀 카드')
const logs = () => vscode.window.tabGroups.all.flatMap(group => group.tabs)
  .filter(tab => tab.label === 'The Zone · 실험 기록')

suite('복귀 카드', () => {
  test('두 명령을 반복해도 같은 그룹에 탭 한 개만 연다', async () => {
    const group = vscode.window.tabGroups.activeTabGroup.viewColumn
    for (const name of ['resume', 'pause', 'resume']) {
      await vscode.commands.executeCommand('theZone.' + name)
    }
    for (let i = 0; !panels().length && i < 50; i++) {
      await new Promise(resolve => setTimeout(resolve, 50))
    }
    assert.equal(panels().length, 1)
    assert.equal(panels()[0].group.viewColumn, group)
    assert.equal(logs().length, 0)
    await vscode.window.tabGroups.close(panels())
  })
  test('실험 기록 명령만 별도 탭 하나를 열고 닫아도 복귀 카드를 유지한다', async () => {
    await vscode.commands.executeCommand('theZone.pause')
    await vscode.commands.executeCommand('theZone.experiment')
    await vscode.commands.executeCommand('theZone.experiment')
    for (let i = 0; !logs().length && i < 50; i++) {
      await new Promise(resolve => setTimeout(resolve, 50))
    }
    assert.equal(logs().length, 1)
    assert.equal(panels().length, 1)
    await vscode.window.tabGroups.close(logs())
    assert.equal(panels().length, 1)
    await vscode.window.tabGroups.close(panels())
  })
})

const { commands } = require('../out/extension')
const { Storage, connect } = require('../out/panel')
const { key } = require('../out/card')

function fixture(storage) {
  const input = new vscode.EventEmitter()
  const closed = new vscode.EventEmitter()
  const replies = []
  let disposed = false
  const panel = {
    webview: {
      onDidReceiveMessage: input.event,
      postMessage: message => replies.push(message)
    },
    onDidDispose: closed.event,
    dispose() {
      disposed = true
      closed.fire()
      input.dispose()
      closed.dispose()
    }
  }
  connect(panel, storage, 'resume', () => true)
  const send = message => input.fire(message)
  send({ type: 'ready' })
  return { panel, replies, send, get disposed() { return disposed } }
}

suite('저장소와 패널 메시지', () => {
  const save = { type: 'save', evidence: 'A', nextCheck: 'B' }
  const remove = { type: 'delete' }

  test('같은 패널에서 Webview 문서가 새로 준비되면 다시 초기화한다', () => {
    let reads = 0
    const view = fixture(new Storage({ get() { reads++ } }))
    view.send({ type: 'ready' })
    assert.equal(reads, 1)
    assert.equal(view.replies.length, 2)
    assert.deepEqual(view.replies[1], view.replies[0])
    view.panel.dispose()
  })

  test('빈 카드, 추가 필드, 잘못된 입력, 닫기에는 쓰지 않는다', () => {
    let calls = 0
    const view = fixture(new Storage({ get() {}, update() { calls++ } }))
    assert.equal(view.replies[0].card, null)
    for (const message of [remove, null, {}, { type: 'other' }, { ...save, updatedAt: 'bad' },
      { ...save, evidence: ' ' }, { ...save, nextCheck: 'a\nb' }, { type: 'close' }]) {
      view.send(message)
    }
    assert.deepEqual(view.replies.slice(1).map(r => r.code), ['invalidEvidence', 'invalidNext'])
    assert.equal(calls, 0)
    assert.ok(view.disposed)
  })

  test('저장과 삭제 거부 뒤 재시도하며 동일 값이면 쓰지 않는다', async () => {
    let value, fail = true, count = 0
    const storage = new Storage({
      get: () => value,
      async update(k, v) {
        assert.equal(k, key)
        count++
        value = v
        if (fail) throw new Error()
      }
    })
    let view = fixture(storage)
    for (const [message, code] of [[save, 'saveFailed'], [remove, 'deleteFailed']]) {
      fail = true
      view.send(message)
      await storage.pending
      assert.equal(view.replies.at(-1).code, code)
      assert.equal(view.disposed, false)
      assert.deepEqual(storage.read(), view.replies[0].card)
      fail = false
      view.send(message)
      await storage.pending
      assert.ok(view.disposed)
      view = fixture(storage)
      if (message === save) {
        assert.equal(view.replies[0].card.evidence, 'A')
        view.send({ ...save, evidence: ' A ' })
        assert.ok(view.disposed)
        assert.equal(count, 2)
        view = fixture(storage)
      }
    }
    assert.equal(view.replies[0].card, null)
    assert.equal(count, 4)
    view.panel.dispose()
  })

  test('연타와 탭 닫기 후에도 진행 중인 쓰기 한 번만 완료한다', async () => {
    let finish, value, count = 0, reads = 0
    const storage = new Storage({
      get() { reads++; return value },
      update(k, next) {
        count++
        return new Promise(resolve => {
          finish = () => { value = next; resolve() }
        })
      }
    })
    const views = []
    const controller = commands(storage, () => 'sample', id => {
      const view = fixture(storage)
      views.push(view)
      return { id, panel: view.panel }
    })
    await controller.invoke('resume')
    const [view] = views
    view.send(save)
    view.send(save)
    view.send(remove)
    view.panel.dispose()
    assert.equal(count, 1)
    const before = reads
    const reopening = controller.invoke('resume')
    await new Promise(resolve => setImmediate(resolve))
    assert.equal(views.length, 1)
    assert.equal(reads, before)
    finish()
    await reopening
    assert.equal(views.length, 2)
    assert.equal(reads, before + 1)
    assert.equal(views[1].replies[0].card.nextCheck, 'B')
    assert.equal(view.replies.length, 1)
    controller.dispose()
  })
})
