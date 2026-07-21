import { describe, expect, it } from 'vitest'
import { addDaysIso, daysBetweenIso, getMonthGrid, isIsoDate } from '../dateUtils'

describe('date utilities', () => {
  it('validates civil dates', () => {
    expect(isIsoDate('2028-02-29')).toBe(true)
    expect(isIsoDate('2027-02-29')).toBe(false)
    expect(isIsoDate('21-07-2026')).toBe(false)
  })

  it('uses UTC day arithmetic across daylight-saving dates', () => {
    expect(daysBetweenIso('2026-03-28', '2026-03-30')).toBe(2)
    expect(addDaysIso('2026-03-28', 2)).toBe('2026-03-30')
  })

  it('creates a six-week Monday-first month grid', () => {
    const grid = getMonthGrid(2026, 6)

    expect(grid).toHaveLength(42)
    expect(grid[0]).toBe('2026-06-29')
    expect(grid[41]).toBe('2026-08-09')
  })
})
