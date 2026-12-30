const test = require('node:test')
const assert = require('node:assert/strict')
const { change, normalize, readCard } = require('../out/card')

for (const [index, name] of ['evidence', 'nextCheck'].entries()) {
  test(name + ' 양끝 공백과 Unicode 경계', () => {
    function input(value) {
      const args = ['a', 'b']
      args[index] = value
      return normalize(...args)
    }
    for (const text of ['한', '🙂'.repeat(280), '글'.repeat(280), 'a  b']) {
      assert.equal(input(' \r\n' + text + ' \t')[name], text)
    }
    for (const value of [null, 1, {}, '', ' \t', 'a\rb', 'a\nb', '🙂'.repeat(281), '글'.repeat(281)]) {
      assert.equal(input(value), index ? 'invalidNext' : 'invalidEvidence')
    }
  })
}

const card = { version: 1, evidence: '<b>', nextCheck: '확인', updatedAt: '2020-01-01T00:00:00.000Z' }

test('없음과 손상을 구분하고 지원하지 않는 형식을 거부한다', () => {
  assert.equal(readCard(undefined), null)
  assert.deepEqual(readCard(card), card)
  for (const value of [null, false, {}, { ...card, version: 2 }, { ...card, extra: true },
    { ...card, evidence: ' ' }, { ...card, nextCheck: 1 }, { ...card, updatedAt: 'bad' },
    { ...card, updatedAt: '2020-02-31T00:00:00.000Z' }]) {
    assert.throws(() => readCard(value))
  }
})

test('같은 입력은 원래 객체와 시각을 유지하고 변경은 한 장으로 교체한다', () => {
  assert.equal(change(card, ' <b>', '확인 '), card)
  const edited = change(card, ' B ', '확인')
  assert.equal(readCard(edited).evidence, 'B')
  assert.notEqual(edited.updatedAt, card.updatedAt)
  assert.equal(change(null, '', ''), 'invalidEvidence')
})
