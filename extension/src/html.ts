import { randomBytes } from 'node:crypto'
import * as vscode from 'vscode'

export function html(webview: vscode.Webview, media: vscode.Uri) {
  const nonce = randomBytes(16).toString('hex')
  const resource = (file: string) => webview.asWebviewUri(vscode.Uri.joinPath(media, file))
  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource}; script-src 'nonce-${nonce}'">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="${resource('card.css')}">
  <title>The Zone · 복귀 카드</title>
</head>
<body>
  <main>
    <section id="write" hidden>
      <h1 id="editTitle">잠시 멈추기</h1>
      <p id="limit">한 칸에 한 줄씩, 최대 280자까지 적을 수 있어요.</p>
      <form novalidate>
        <label for="fact">어떤 판단을 했고, 근거는 무엇인가요?</label>
        <textarea id="fact" rows="2" required aria-describedby="limit factError" placeholder="예) 캐시를 비우니 테스트가 통과했어요"></textarea>
        <p id="factError" role="alert"></p>
        <label for="next">다음에 무엇을 확인할까요?</label>
        <textarea id="next" rows="2" required aria-describedby="limit nextError" placeholder="예) 캐시 키에 사용자 ID가 있는지 확인하기"></textarea>
        <p id="nextError" role="alert"></p>
        <p role="alert" id="problem"></p>
        <footer><small><span><kbd>Enter</kbd> 다음</span> <span><kbd>Ctrl+Enter</kbd> 저장</span> <span><kbd>Esc</kbd> 취소</span></small>
          <button type="button" class="push" id="cancel">취소</button>
          <button id="save" aria-keyshortcuts="Control+Enter" class="primary">저장하고 닫기</button>
        </footer>
      </form>
    </section>
    <section id="read" hidden>
      <div class="row"><h1 tabindex="-1">이어 보기</h1><time></time></div>
      <dl>
        <dt>마지막 판단과 근거</dt><dd></dd>
        <dt>다음에 확인할 일</dt><dd></dd>
      </dl>
      <footer><button id="erase" class="danger">삭제</button>
        <button id="edit" class="push">수정</button><button id="back" class="primary">편집기로 돌아가기 (Esc)</button></footer>
    </section>
    <section id="confirm" hidden role="alertdialog" aria-labelledby="question" aria-describedby="warning">
      <h1 id="question">복귀 카드를 삭제할까요?</h1>
      <p id="warning">이 폴더의 카드를 삭제하면 되돌릴 수 없어요.</p>
      <p role="alert" id="deleteProblem"></p>
      <footer><button id="keep" class="push">취소</button><button id="remove" class="danger">삭제하기</button></footer>
    </section>
    <section id="empty" hidden>
      <h1 tabindex="-1">아직 이 폴더에 카드가 없어요</h1>
      <p>작업을 멈출 때 확인한 내용과 다음에 할 일을 남겨 보세요.</p>
      <footer><button class="push" id="closeEmpty">닫기</button><button class="primary" id="create">카드 쓰기</button></footer>
    </section>
  </main>
  <script nonce="${nonce}" src="${resource('card.js')}"></script>
</body>
</html>`
}
