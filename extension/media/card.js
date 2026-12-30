(() => {
  const api = acquireVsCodeApi()
  const $ = id => document.getElementById(id)
  const form = document.querySelector('form')
  const fields = [$('fact'), $('next')]
  const errors = {
    saveFailed: '카드를 저장하지 못했어요. 다시 저장해 주세요.',
    deleteFailed: '카드를 삭제하지 못했어요. 다시 시도해 주세요.'
  }
  let card, mode, origin, busy = false

  function clearError(field) {
    field.removeAttribute('aria-invalid')
    $(field.id + 'Error').textContent = ''
  }
  for (const field of fields) field.oninput = () => clearError(field)

  function show(id) {
    fields.forEach(clearError)
    mode = id
    for (const section of document.querySelectorAll('section')) section.hidden = section.id !== id
    $('problem').textContent = $('deleteProblem').textContent = ''
    if (id === 'read') {
      const time = document.querySelector('time')
      time.dateTime = card.updatedAt
      time.textContent = '마지막 수정 ' + new Date(card.updatedAt).toLocaleString('ko-KR', {
        year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
      })
      const [fact, next] = document.querySelectorAll('dd')
      fact.textContent = card.evidence
      next.textContent = card.nextCheck
    }
    focusTarget()
  }

  function focusTarget() {
    const id = mode
    const target = id === 'write' ? fields[0] : id === 'confirm' ? $('keep') : $(id).querySelector('h1')
    target.focus()
  }

  function write() {
    origin = mode
    $('editTitle').textContent = card ? '복귀 카드 수정' : '잠시 멈추기'
    fields[0].value = card?.evidence ?? ''
    fields[1].value = card?.nextCheck ?? ''
    show('write')
  }

  function cancel() {
    if (busy) return
    if (mode === 'confirm') {
      show('read')
      $('erase').focus()
    }
    else if (mode === 'write' && origin) show(origin)
    else api.postMessage({ type: 'close' })
  }

  function pending(value) {
    busy = value
    $(mode === 'confirm' ? 'remove' : 'save').setAttribute('aria-busy', String(value))
    for (const button of document.querySelectorAll('button')) button.disabled = value
    for (const field of fields) field.readOnly = value
    $('save').textContent = value ? '저장 중…' : '저장하고 닫기'
    $('remove').textContent = value ? '삭제 중…' : '삭제하기'
  }

  function error(code) {
    pending(false)

    const target = { invalidEvidence: 'fact', invalidNext: 'next', saveFailed: 'save', deleteFailed: 'keep' }
    const field = $(target[code])
    if (fields.includes(field)) {
      const text = field.value.trim()
      field.setAttribute('aria-invalid', 'true')
      $(field.id + 'Error').textContent = !text
        ? (field === fields[0] ? '확인한 내용을 적어 주세요.' : '다음에 확인할 일을 적어 주세요.')
        : /[\r\n]/.test(text) ? '줄바꿈을 지우고 한 줄로 적어 주세요.'
        : '280자까지 적을 수 있어요. ' + ([...text].length - 280) + '자를 줄여 주세요.'
    } else {
      $(mode === 'confirm' ? 'deleteProblem' : 'problem').textContent = errors[code]
    }
    field.focus()
  }

  $('create').onclick = $('edit').onclick = write
  $('cancel').onclick = $('back').onclick = $('keep').onclick = $('closeEmpty').onclick = cancel
  $('erase').onclick = () => show('confirm')
  $('remove').onclick = () => {
    if (busy || mode !== 'confirm') return
    pending(true)
    api.postMessage({ type: 'delete' })
  }
  form.onsubmit = event => {
    event.preventDefault()
    if (busy || mode !== 'write') return
    $('problem').textContent = ''
    const [evidence, nextCheck] = fields.map(field => field.value.trim())
    const invalid = value => !value || /[\r\n]/.test(value) || [...value].length > 280
    if (invalid(evidence)) return error('invalidEvidence')
    if (invalid(nextCheck)) return error('invalidNext')
    pending(true)
    api.postMessage({ type: 'save', evidence, nextCheck })
  }

  document.addEventListener('keydown', event => {
    if (event.isComposing || event.keyCode === 229 || busy) return
    if (event.key !== 'Escape' && event.key !== 'Enter') return
    if (event.repeat) return event.preventDefault()
    if (event.key === 'Escape') {
      event.preventDefault()
      cancel()
    } else if (mode === 'write' && (event.ctrlKey || fields.includes(event.target))) {
      event.preventDefault()
      if (event.ctrlKey) form.requestSubmit()
      else (event.target === fields[0] ? fields[1] : $('save')).focus()
    }
  })

  window.addEventListener('message', ({ data }) => {
    if (data.type === 'init' && !mode) {
      card = data.card
      if (data.intent === 'pause') write()
      else show(card ? 'read' : 'empty')
    } else if (data.type === 'invoke' && !busy && mode) {
      if (data.intent === 'pause' && (mode === 'read' || mode === 'empty')) write()
      else if (document.activeElement === document.body) focusTarget()
    } else if (data.type === 'error' && busy) error(data.code)
  })
  api.postMessage({ type: 'ready' })
})()
