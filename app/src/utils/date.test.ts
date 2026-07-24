import { describe, expect, it } from 'vitest'
import {
  addCalendarDays,
  buildMonthGrid,
  differenceInCalendarDays,
  floorMod,
  toDateKey,
} from './date'

describe('calendar date helpers', () => {
  it('calculates calendar-day differences across months and leap days', () => {
    expect(differenceInCalendarDays('2024-03-01', '2024-02-28')).toBe(2)
    expect(differenceInCalendarDays('2026-01-01', '2025-12-31')).toBe(1)
  })

  it('adds days without exposing time-of-day details', () => {
    expect(toDateKey(addCalendarDays('2026-01-31', 1))).toBe('2026-02-01')
    expect(toDateKey(addCalendarDays('2026-01-01', -1))).toBe('2025-12-31')
  })

  it('uses mathematical modulo for negative values', () => {
    expect(floorMod(-1, 12)).toBe(11)
    expect(floorMod(-13, 12)).toBe(11)
  })

  it('creates a six-week month grid starting on Monday', () => {
    const grid = buildMonthGrid(new Date(2026, 6, 1, 12), 1)
    expect(grid).toHaveLength(42)
    expect(grid[0].dateKey).toBe('2026-06-29')
    expect(grid[41].dateKey).toBe('2026-08-09')
  })
})
