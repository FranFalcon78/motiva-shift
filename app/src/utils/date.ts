import type { WeekStart } from '../types/domain'

const DATE_KEY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/

export interface CalendarCell {
  date: Date
  dateKey: string
  isCurrentMonth: boolean
}

export function toDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function parseDateKey(value: string): Date {
  const match = DATE_KEY_PATTERN.exec(value)
  if (!match) {
    throw new Error(`Invalid date key: ${value}`)
  }

  const [, year, month, day] = match
  return new Date(Number(year), Number(month) - 1, Number(day), 12)
}

export function isValidDateKey(value: string): boolean {
  if (!DATE_KEY_PATTERN.test(value)) return false

  try {
    return toDateKey(parseDateKey(value)) === value
  } catch {
    return false
  }
}

function calendarOrdinal(value: string | Date): number {
  const date = typeof value === 'string' ? parseDateKey(value) : value
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000)
}

export function differenceInCalendarDays(later: string | Date, earlier: string | Date): number {
  return calendarOrdinal(later) - calendarOrdinal(earlier)
}

export function addCalendarDays(value: string | Date, amount: number): Date {
  const date = typeof value === 'string' ? parseDateKey(value) : new Date(value)
  date.setDate(date.getDate() + amount)
  return date
}

export function floorMod(value: number, divisor: number): number {
  return ((value % divisor) + divisor) % divisor
}

export function buildMonthGrid(month: Date, weekStartsOn: WeekStart): CalendarCell[] {
  const firstOfMonth = new Date(month.getFullYear(), month.getMonth(), 1, 12)
  const weekday = firstOfMonth.getDay()
  const leadingDays = floorMod(weekday - weekStartsOn, 7)
  const gridStart = addCalendarDays(firstOfMonth, -leadingDays)

  return Array.from({ length: 42 }, (_, index) => {
    const date = addCalendarDays(gridStart, index)
    return {
      date,
      dateKey: toDateKey(date),
      isCurrentMonth: date.getMonth() === month.getMonth(),
    }
  })
}

export function getWeekdayLabels(locale: string, weekStartsOn: WeekStart): string[] {
  // 2024-01-07 was a Sunday. Using a fixed date keeps labels deterministic.
  const sunday = new Date(2024, 0, 7, 12)
  const formatter = new Intl.DateTimeFormat(locale, { weekday: 'short' })

  return Array.from({ length: 7 }, (_, index) => {
    const offset = (weekStartsOn + index) % 7
    return formatter.format(addCalendarDays(sunday, offset)).replace('.', '')
  })
}

export function formatMonthYear(month: Date, locale: string): string {
  const formatted = new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
  }).format(month)
  return formatted.charAt(0).toLocaleUpperCase(locale) + formatted.slice(1)
}

export function formatLongDate(dateKey: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parseDateKey(dateKey))
}
