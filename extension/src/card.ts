export const key = 'theZone.returnCard'

export type CardV1 = {
  version: 1
  evidence: string
  nextCheck: string
  updatedAt: string
}

function line(value: unknown) {
  if (typeof value !== 'string') return
  const text = value.trim()
  if (text && !/[\r\n]/.test(text) && [...text].length <= 280) return text
}

export function normalize(first: unknown, second: unknown) {
  const evidence = line(first)
  if (!evidence) return 'invalidEvidence'
  const nextCheck = line(second)
  if (!nextCheck) return 'invalidNext'
  return { evidence, nextCheck }
}

export function readCard(value: unknown): CardV1 | null {
  if (value === undefined) return null
  if (value && typeof value === 'object' && Object.keys(value).length === 4 &&
      'version' in value && value.version === 1 && 'updatedAt' in value &&
      typeof value.updatedAt === 'string' && 'evidence' in value && 'nextCheck' in value) {
    const fields = normalize(value.evidence, value.nextCheck)
    if (typeof fields !== 'string' && fields.evidence === value.evidence &&
        fields.nextCheck === value.nextCheck &&
        new Date(value.updatedAt).toISOString() === value.updatedAt) {
      return { version: 1, ...fields, updatedAt: value.updatedAt }
    }
  }
  throw new Error('Invalid card')
}

export function change(card: CardV1 | null, first: unknown, second: unknown) {
  const fields = normalize(first, second)
  if (typeof fields === 'string') return fields
  if (fields.evidence === card?.evidence && fields.nextCheck === card.nextCheck) return card
  return { version: 1 as const, ...fields, updatedAt: new Date().toISOString() }
}
