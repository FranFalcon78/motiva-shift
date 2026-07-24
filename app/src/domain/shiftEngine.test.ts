import { describe, expect, it } from 'vitest'
import { createDefaultSchedule } from '../data/defaults'
import { getCalculatedShift, getCycleIndex, resolveDay } from './shiftEngine'

function fixture() {
  const profile = createDefaultSchedule('es')
  profile.anchorDate = '2026-01-01'
  return profile
}

describe('shift cycle engine', () => {
  it('maps the American 2-2-2-6 pattern from the anchor date', () => {
    const profile = fixture()
    const names = Array.from({ length: 12 }, (_, offset) => {
      const day = String(offset + 1).padStart(2, '0')
      return getCalculatedShift(profile, `2026-01-${day}`).shift?.names.es
    })

    expect(names).toEqual([
      'Tarde',
      'Tarde',
      'Mañana',
      'Mañana',
      'Noche',
      'Noche',
      'Libre',
      'Libre',
      'Libre',
      'Libre',
      'Libre',
      'Libre',
    ])
  })

  it('repeats after the complete cycle', () => {
    const profile = fixture()
    expect(getCycleIndex(profile, '2026-01-01')).toBe(0)
    expect(getCycleIndex(profile, '2026-01-13')).toBe(0)
    expect(getCalculatedShift(profile, '2026-01-13').shift?.names.es).toBe('Tarde')
  })

  it('calculates dates before the anchor with a positive modular index', () => {
    const profile = fixture()
    expect(getCycleIndex(profile, '2025-12-31')).toBe(11)
    expect(getCalculatedShift(profile, '2025-12-31').shift?.names.es).toBe('Libre')
  })

  it('applies a one-day shift override without changing the cycle', () => {
    const profile = fixture()
    profile.overrides['2026-01-01'] = {
      date: '2026-01-01',
      shiftTypeId: 'shift-night',
      isHoliday: false,
      note: 'Cambio con compañero',
    }

    const resolved = resolveDay(profile, '2026-01-01')
    expect(resolved.shift?.names.es).toBe('Noche')
    expect(resolved.isOverridden).toBe(true)
    expect(resolved.note).toBe('Cambio con compañero')
    expect(getCalculatedShift(profile, '2026-01-01').shift?.names.es).toBe('Tarde')
  })

  it('keeps the calculated shift while marking a holiday', () => {
    const profile = fixture()
    profile.overrides['2026-01-03'] = {
      date: '2026-01-03',
      isHoliday: true,
      holidayName: 'Festivo local',
    }

    const resolved = resolveDay(profile, '2026-01-03')
    expect(resolved.shift?.names.es).toBe('Mañana')
    expect(resolved.isOverridden).toBe(false)
    expect(resolved.isHoliday).toBe(true)
    expect(resolved.holidayName).toBe('Festivo local')
  })
})
