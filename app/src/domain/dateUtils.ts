const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const DAY_MS = 86_400_000

export interface IsoDateParts {
  year: number
  month: number
  day: number
}

export function isIsoDate(value: string): boolean {
  if (!ISO_DATE_RE.test(value)) return false

  const parts = getIsoDateParts(value)
  const date = new Date(Date.UTC(parts.year, parts.month - 1, parts.day))

  return (
    date.getUTCFullYear() === parts.year &&
    date.getUTCMonth() === parts.month - 1 &&
    date.getUTCDate() === parts.day
  )
}

export function getIsoDateParts(value: string): IsoDateParts {
  const [yearText, monthText, dayText] = value.split('-')
  const year = Number(yearText)
  const month = Number(monthText)
  const day = Number(dayText)

  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
    throw new Error(`Invalid ISO date: ${value}`)
  }

  return { year, month, day }
}

export function isoToUtcDate(value: string): Date {
  if (!isIsoDate(value)) throw new Error(`Invalid ISO date: ${value}`)
  const { year, month, day } = getIsoDateParts(value)
  return new Date(Date.UTC(year, month - 1, day))
}

export function isoToDisplayDate(value: string): Date {
  const { year, month, day } = getIsoDateParts(value)
  return new Date(Date.UTC(year, month - 1, day, 12))
}

export function utcDateToIso(date: Date): string {
  const year = String(date.getUTCFullYear()).padStart(4, '0')
  const month = String(date.getUTCMonth() + 1).padStart(2, '0')
  const day = String(date.getUTCDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getTodayIso(now = new Date()): string {
  const year = String(now.getFullYear()).padStart(4, '0')
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function addDaysIso(value: string, amount: number): string {
  const date = isoToUtcDate(value)
  date.setUTCDate(date.getUTCDate() + amount)
  return utcDateToIso(date)
}

export function daysBetweenIso(from: string, to: string): number {
  return Math.round((isoToUtcDate(to).getTime() - isoToUtcDate(from).getTime()) / DAY_MS)
}

export function getMonthGrid(
  year: number,
  monthIndex: number,
  weekStartsOn: 1 = 1,
): string[] {
  const firstDay = new Date(Date.UTC(year, monthIndex, 1))
  const dayOfWeek = firstDay.getUTCDay()
  const offset = (dayOfWeek - weekStartsOn + 7) % 7
  const gridStart = new Date(Date.UTC(year, monthIndex, 1 - offset))

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(gridStart)
    date.setUTCDate(gridStart.getUTCDate() + index)
    return utcDateToIso(date)
  })
}

export function isDateInMonth(value: string, year: number, monthIndex: number): boolean {
  const parts = getIsoDateParts(value)
  return parts.year === year && parts.month === monthIndex + 1
}

export function getDayNumber(value: string): number {
  return getIsoDateParts(value).day
}

export function getWeekdayLabels(locale: string, weekStartsOn: 1 = 1): string[] {
  const monday = new Date(Date.UTC(2024, 0, 1, 12))
  const formatter = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' })

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday)
    date.setUTCDate(monday.getUTCDate() + ((weekStartsOn - 1 + index) % 7))
    return formatter.format(date).replace('.', '')
  })
}

function uppercaseFirst(value: string, locale: string): string {
  const [first = '', ...rest] = Array.from(value)
  return `${first.toLocaleUpperCase(locale)}${rest.join('')}`
}

export function formatLongDate(value: string, locale: string): string {
  const formatted = new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(isoToDisplayDate(value))

  return uppercaseFirst(formatted, locale)
}

export function formatMonth(year: number, monthIndex: number, locale: string): string {
  const formatted = new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, monthIndex, 1, 12)))

  return uppercaseFirst(formatted, locale)
}
