import { isDeepStrictEqual } from 'node:util'
import type { Memento } from 'vscode'

const key = 'theZone.experiment.v1'
const order = 'ABBABAABABBA'
type Trial = { skip: number } | {
  j: number, r: number, f: number, i: number, burden: boolean, cost: boolean
}

function choice(n: unknown, max: number) {
  return typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= max
}

function valid(value: unknown, index: number): value is Trial {
  if (!value || typeof value !== 'object' || Array.isArray(value) || index >= order.length) return false
  const row = value as Record<string, unknown>
  const count = Object.keys(row).length
  if ('skip' in row) return count === 1 && choice(row.skip, 2)
  return count === 6 && choice(row.j, 7) && choice(row.r, 5) && choice(row.f, 7) &&
    choice(row.i, 5) && typeof row.burden === 'boolean' && typeof row.cost === 'boolean' &&
    (!row.cost || order[index] === 'B')
}

export class Trials {
  private fallback?: { before: Trial[], attempted: Trial[] }

  constructor(private state: Pick<Memento, 'get' | 'update'>) {}

  read(): Trial[] {
    const data = this.state.get<unknown>(key, [])
    if (this.fallback && isDeepStrictEqual(data, this.fallback.attempted)) return this.fallback.before
    this.fallback = undefined
    if (!Array.isArray(data) || data.length > order.length || !data.every(valid)) {
      throw new Error('기존 실험 기록을 읽을 수 없어 변경하지 않았습니다.')
    }
    return data
  }

  async change(action: 'append' | 'undo' | 'erase', previous: unknown, row?: unknown) {
    const current = this.read()
    if (!isDeepStrictEqual(previous, current)) {
      throw new Error('기록이 바뀌었습니다. 실험 기록 탭을 닫고 다시 열어 주세요.')
    }
    let next: Trial[]
    if (action === 'append') {
      if (!valid(row, current.length)) throw new Error('회차와 응답을 확인해 주세요.')
      next = [...current, row]
    } else {
      next = action === 'undo' ? current.slice(0, -1) : []
    }
    // Memento may expose an attempted value before the write succeeds.
    this.fallback = { before: current, attempted: next }
    try {
      await this.state.update(key, next.length ? next : undefined)
    } catch {
      throw new Error('실험 기록을 저장하지 못했습니다. 선택한 답을 확인하고 다시 시도해 주세요.')
    }
    this.fallback = undefined
    return next
  }
}

export function csv(rows: Trial[]) {
  const times = ['1분 이내', '2~5분', '6~10분', '11~20분', '못함']
  const lines = rows.map((row, i) => {
    const values = 'skip' in row
      ? ['—', '—', '—', '—', ['20분 전 종료', '방식이 달라짐', '기록 놓침'][row.skip]]
      : [
          [...times, '전엔 몰입 안 함', '계속 몰입', '모름'][row.j],
          times[row.r] ?? '모름',
          ['1 전혀', '2', '3', '4 보통', '5', '6', '7 매우 깊게', '모름'][row.f],
          ['0회', '1회', '2회', '3회', '4회 이상', '모름'][row.i],
          [row.burden && '기록 방해', row.cost && '카드 부담'].filter(Boolean).join(' · ')
        ]
    return [i + 1, order[i], ...values].join(',')
  })
  return ['\uFEFF회차,방식,재몰입,생각 복구,깊이,추가 중단,참고', ...lines].join('\r\n')
}
