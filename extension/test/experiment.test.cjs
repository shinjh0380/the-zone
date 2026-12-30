const test = require('node:test')
const assert = require('node:assert/strict')
const { Trials, csv } = require('../out/trials')

const key = 'theZone.experiment.v1'
const answer = { j: 2, r: 0, f: 4, i: 1, burden: false, cost: false }

function fixture() {
  const data = new Map([['theZone.returnCard', 'preserve']])
  const state = {
    get(k, fallback) { return data.has(k) ? data.get(k) : fallback },
    async update(k, value) {
      if (value === undefined) data.delete(k)
      else data.set(k, value)
    }
  }
  const log = new Trials(state)
  return { data, state, log }
}

test('조회는 쓰지 않고 저장·재시작·되돌리기·삭제는 실험 키만 바꾼다', async () => {
  const { data, state, log } = fixture()
  assert.deepEqual(log.read(), [])
  assert.equal(data.size, 1)
  await log.change('append', [], answer)
  const restart = new Trials(state)
  assert.deepEqual(restart.read(), [answer])
  await restart.change('append', [answer], { skip: 0 })
  await restart.change('undo', [answer, { skip: 0 }])
  assert.deepEqual(log.read(), [answer])
  await log.change('erase', [answer])
  assert.deepEqual([...data], [['theZone.returnCard', 'preserve']])
})

test('잘못된 범위·추가 필드·중복 저장과 13번째 회차를 거부한다', async () => {
  const { log } = fixture()
  for (const row of [null, {skip: 3}, {skip: 0, text: 'x'}, {...answer, cost:true}, {...answer, text:'x'},
      {...answer, j:8}, {...answer, r:6}, {...answer, i:-1}, {...answer, f:1.5}, {...answer, burden:0}]) {
    await assert.rejects(log.change('append', [], row))
  }
  await log.change('append', [], answer)
  await assert.rejects(log.change('append', [], answer))
  await assert.rejects(log.change('erase', []))
  for (let i = 1; i < 12; i++) await log.change('append', log.read(), answer)
  await assert.rejects(log.change('append', log.read(), answer))
  assert.equal(log.read().length, 12)
})

test('손상된 이전 기록을 빈 목록으로 덮어쓰지 않는다', async () => {
  const { log, data } = fixture()
  data.set(key, [{ unknown: true }])
  assert.throws(() => log.read())
  await assert.rejects(log.change('append', [], answer))
  assert.deepEqual(data.get(key), [{ unknown: true }])
})

test('저장 실패 후에는 마지막 성공 상태로 재시도한다', async () => {
  const { state, log } = fixture()
  const write = state.update
  state.update = async (...args) => { await write(...args); throw new Error('write failed') }
  await assert.rejects(log.change('append', [], answer))
  assert.deepEqual(log.read(), [])
  state.update = write
  await log.change('append', [], answer)
  assert.deepEqual(log.read(), [answer])
})

test('실패한 기록을 다시 저장할 때 다른 창에서 바꾼 최신 기록을 덮지 않는다', async () => {
  const { state, data, log } = fixture()
  const write = state.update
  state.update = async (...args) => { await write(...args); throw new Error('write failed') }
  await assert.rejects(log.change('append', [], answer))
  state.update = write
  data.set(key, [{ skip: 2 }])
  await assert.rejects(log.change('append', [], answer), /기록이 바뀌었습니다/)
  assert.deepEqual(log.read(), [{ skip: 2 }])
})

test('CSV는 브라우저처럼 UTF-8 BOM, 한글 응답, 회차 순서와 건너뛴 이유를 보존한다', () => {
  const rows = [answer, {...answer, cost:true, burden:true}, {skip:2}, {...answer, j:4}]
  const lines = csv(rows).split('\r\n')
  assert.equal(lines[0], '\uFEFF회차,방식,재몰입,생각 복구,깊이,추가 중단,참고')
  assert.equal(lines[1], '1,A,6~10분,1분 이내,5,1회,')
  assert.equal(lines[2], '2,B,6~10분,1분 이내,5,1회,기록 방해 · 카드 부담')
  assert.equal(lines[3], '3,B,—,—,—,—,기록 놓침')
  assert.equal(lines[4], '4,A,못함,1분 이내,5,1회,')
})
