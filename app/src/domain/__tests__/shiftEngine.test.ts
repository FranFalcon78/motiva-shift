import { describe, expect, it } from 'vitest'
import { createDefaultConfig } from '../defaults'
import {
  findNextShiftChange,
  getCycleIndex,
  getScheduledShiftId,
  getShiftDurationMinutes,
  positiveModulo,
  resolveDay,
} from '../shiftEngine'
import type { DayOverride } from '../types'

describe('shift engine', () => {
  it('uses a positive modulo for dates before the anchor', () => {
    expect(positiveModulo(-1, 3)).toBe(2)
    expect(getCycleIndex('2026-01-09', '2026-01-10', 3)).toBe(2)
  })

  it('returns the expected default sequence', () => {
    const config = createDefaultConfig('2026-01-10')

    expect(getScheduledShiftId('2026-01-10', config)).toBe('afternoon')
    expect(getScheduledShiftId('2026-01-12', config)).toBe('morning')
    expect(getScheduledShiftId('2026-01-14', config)).toBe('night')
    expect(getScheduledShiftId('2026-01-16', config)).toBe('rest')
    expect(getScheduledShiftId('2026-01-22', config)).toBe('afternoon')
    expect(getScheduledShiftId('2026-01-09', config)).toBe('rest')
  })

  it('keeps the cycle aligned across leap day', () => {
    const config = createDefaultConfig('2028-02-28')

    expect(getScheduledShiftId('2028-02-28', config)).toBe('afternoon')
    expect(getScheduledShiftId('2028-02-29', config)).toBe('afternoon')
    expect(getScheduledShiftId('2028-03-01', config)).toBe('morning')
  })

  it('applies a day override without changing the scheduled shift', () => {
    const config = createDefaultConfig('2026-01-10')
    const override: DayOverride = {
      date: '2026-01-10',
      shiftId: 'rest',
      isHoliday: true,
      note: 'Cambio autorizado',
      updatedAt: '2026-01-01T12:00:00.000Z',
    }

    const result = resolveDay('2026-01-10', config, override)

    expect(result.scheduledShift.id).toBe('afternoon')
    expect(result.effectiveShift.id).toBe('rest')
    expect(result.isOverridden).toBe(true)
    expect(result.isHoliday).toBe(true)
  })

  it('calculates overnight duration', () => {
    const config = createDefaultConfig('2026-01-10')
    const night = config.shifts.find((shift) => shift.id === 'night')

    expect(night).toBeDefined()
    expect(getShiftDurationMinutes(night!)).toBe(480)
  })

  it('finds the next effective shift change', () => {
    const config = createDefaultConfig('2026-01-10')
    const result = findNextShiftChange('2026-01-10', config, new Map())

    expect(result?.date).toBe('2026-01-12')
    expect(result?.effectiveShift.id).toBe('morning')
  })
})
