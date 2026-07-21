import { addDaysIso, daysBetweenIso } from './dateUtils'
import type { AppConfig, DayOverride, ResolvedDay, ShiftDefinition } from './types'

export function positiveModulo(value: number, divisor: number): number {
  if (!Number.isInteger(divisor) || divisor <= 0) {
    throw new Error('Divisor must be a positive integer')
  }

  return ((value % divisor) + divisor) % divisor
}

export function getCycleIndex(date: string, anchorDate: string, cycleLength: number): number {
  return positiveModulo(daysBetweenIso(anchorDate, date), cycleLength)
}

export function getShiftById(
  shifts: readonly ShiftDefinition[],
  shiftId: string,
): ShiftDefinition {
  const shift = shifts.find((candidate) => candidate.id === shiftId)
  if (!shift) throw new Error(`Unknown shift id: ${shiftId}`)
  return shift
}

export function getScheduledShiftId(date: string, config: AppConfig): string {
  if (config.cycle.length === 0) throw new Error('Cycle cannot be empty')

  const index = getCycleIndex(date, config.anchorDate, config.cycle.length)
  const shiftId = config.cycle[index]

  if (!shiftId) throw new Error(`Missing shift at cycle index ${index}`)
  return shiftId
}

export function resolveDay(
  date: string,
  config: AppConfig,
  override: DayOverride | null = null,
): ResolvedDay {
  const scheduledShift = getShiftById(config.shifts, getScheduledShiftId(date, config))
  const effectiveShift = override?.shiftId
    ? getShiftById(config.shifts, override.shiftId)
    : scheduledShift

  return {
    date,
    scheduledShift,
    effectiveShift,
    override,
    isOverridden: Boolean(override?.shiftId),
    isHoliday: override?.isHoliday ?? false,
    note: override?.note ?? '',
  }
}

export function getShiftDurationMinutes(shift: ShiftDefinition): number | null {
  if (!shift.startTime || !shift.endTime) return null

  const [startHourText, startMinuteText] = shift.startTime.split(':')
  const [endHourText, endMinuteText] = shift.endTime.split(':')
  const start = Number(startHourText) * 60 + Number(startMinuteText)
  const end = Number(endHourText) * 60 + Number(endMinuteText)

  if (![start, end].every(Number.isFinite)) return null
  return positiveModulo(end - start, 24 * 60) || 24 * 60
}

export function findNextShiftChange(
  date: string,
  config: AppConfig,
  overrides: ReadonlyMap<string, DayOverride>,
  maximumDays = 366,
): ResolvedDay | null {
  const current = resolveDay(date, config, overrides.get(date) ?? null)

  for (let offset = 1; offset <= maximumDays; offset += 1) {
    const candidateDate = addDaysIso(date, offset)
    const candidate = resolveDay(
      candidateDate,
      config,
      overrides.get(candidateDate) ?? null,
    )

    if (candidate.effectiveShift.id !== current.effectiveShift.id) return candidate
  }

  return null
}
