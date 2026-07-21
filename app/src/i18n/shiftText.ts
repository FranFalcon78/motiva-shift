import type { ShiftDefinition } from '@/domain/types'

type Translate = (key: string) => string

export function getShiftLabel(shift: ShiftDefinition, translate: Translate): string {
  return shift.customLabel.trim() || translate(shift.labelKey)
}

export function getShiftShortLabel(
  shift: ShiftDefinition,
  translate: Translate,
): string {
  return shift.customShortLabel.trim() || translate(shift.shortLabelKey)
}

export function getShiftTime(shift: ShiftDefinition): string {
  if (!shift.startTime || !shift.endTime) return ''
  return `${shift.startTime}–${shift.endTime}`
}
