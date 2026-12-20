const toDate = (ym: string) => {
  const [y, m] = ym.split('-').map(Number)
  return new Date(y, m - 1, 1)
}

/** Inclusive month count between two YYYY-MM values (end null = now). */
export function monthsBetween(start: string, end: string | null): number {
  const s = toDate(start)
  const e = end ? toDate(end) : new Date()
  return (e.getFullYear() - s.getFullYear()) * 12 + (e.getMonth() - s.getMonth()) + 1
}

export function formatDuration(months: number): string {
  const y = Math.floor(months / 12)
  const m = months % 12
  const parts: Array<string> = []
  if (y) parts.push(`${y} yr${y > 1 ? 's' : ''}`)
  if (m) parts.push(`${m} mo${m > 1 ? 's' : ''}`)
  return parts.join(' ') || '1 mo'
}

const fmt = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric' })

export function formatMonth(ym: string | null): string {
  return ym ? fmt.format(toDate(ym)) : 'Present'
}

/** Whole years since a YYYY-MM date. */
export function yearsSince(start: string): number {
  return Math.floor(monthsBetween(start, null) / 12)
}
