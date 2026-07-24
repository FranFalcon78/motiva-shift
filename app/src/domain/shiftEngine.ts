import type { ResolvedDay, ScheduleProfile, ShiftType } from '../types/domain'
import { differenceInCalendarDays, floorMod } from '../utils/date'

export function getCycleIndex(profile: ScheduleProfile, dateKey: string): number | null {
  if (profile.cycle.length === 0) return null

  const elapsed = differenceInCalendarDays(dateKey, profile.anchorDate)
  return floorMod(elapsed, profile.cycle.length)
}

export function getCalculatedShift(
  profile: ScheduleProfile,
  dateKey: string,
): { cycleIndex: number | null; shift: ShiftType | null } {
  const cycleIndex = getCycleIndex(profile, dateKey)
  if (cycleIndex === null) return { cycleIndex: null, shift: null }

  const entry = profile.cycle[cycleIndex]
  const shift = profile.shifts.find((item) => item.id === entry?.shiftTypeId) ?? null
  return { cycleIndex, shift }
}

export function resolveDay(profile: ScheduleProfile, dateKey: string): ResolvedDay {
  const calculated = getCalculatedShift(profile, dateKey)
  const override = profile.overrides[dateKey] ?? null
  const hasShiftOverride = Boolean(override?.shiftTypeId)
  const shift = hasShiftOverride
    ? profile.shifts.find((item) => item.id === override?.shiftTypeId) ?? calculated.shift
    : calculated.shift

  return {
    date: dateKey,
    cycleIndex: calculated.cycleIndex,
    shift,
    override,
    isOverridden: hasShiftOverride,
    isHoliday: override?.isHoliday ?? false,
    holidayName: override?.holidayName?.trim() ?? '',
    note: override?.note?.trim() ?? '',
  }
}

export function formatShiftTime(shift: ShiftType | null): string {
  if (!shift || shift.isRest || !shift.startTime || !shift.endTime) return ''
  return `${shift.startTime}–${shift.endTime}`
}
