import { isIsoDate } from './dateUtils'
import type {
  AppConfig,
  BackupDocument,
  DayOverride,
  ShiftDefinition,
  SupportedLocale,
  ThemeMode,
} from './types'

const TIME_RE = /^(?:[01]\d|2[0-3]):[0-5]\d$/
const COLOR_RE = /^#[0-9a-fA-F]{6}$/
const SUPPORTED_LOCALES = new Set<SupportedLocale>(['es', 'en'])
const THEME_MODES = new Set<ThemeMode>(['system', 'light', 'dark'])

export class BackupValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'BackupValidationError'
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function requireString(record: Record<string, unknown>, key: string): string {
  const value = record[key]
  if (typeof value !== 'string') throw new BackupValidationError(`Invalid ${key}`)
  return value
}

function parseShift(value: unknown): ShiftDefinition {
  if (!isRecord(value)) throw new BackupValidationError('Invalid shift')

  const shift: ShiftDefinition = {
    id: requireString(value, 'id'),
    labelKey: requireString(value, 'labelKey'),
    customLabel: requireString(value, 'customLabel'),
    shortLabelKey: requireString(value, 'shortLabelKey'),
    customShortLabel: requireString(value, 'customShortLabel'),
    startTime: requireString(value, 'startTime'),
    endTime: requireString(value, 'endTime'),
    color: requireString(value, 'color'),
    isWork: value.isWork === true,
  }

  if (!shift.id.trim()) throw new BackupValidationError('Shift id cannot be empty')
  if (!COLOR_RE.test(shift.color)) throw new BackupValidationError('Invalid shift color')

  const hasStart = shift.startTime.length > 0
  const hasEnd = shift.endTime.length > 0
  if (hasStart !== hasEnd) throw new BackupValidationError('Shift times must be complete')
  if (hasStart && (!TIME_RE.test(shift.startTime) || !TIME_RE.test(shift.endTime))) {
    throw new BackupValidationError('Invalid shift time')
  }

  return shift
}

function parseConfig(value: unknown): AppConfig {
  if (!isRecord(value)) throw new BackupValidationError('Invalid configuration')
  if (value.schemaVersion !== 1) throw new BackupValidationError('Unsupported schema version')

  const title = requireString(value, 'title').trim()
  const locale = value.locale
  const theme = value.theme
  const anchorDate = requireString(value, 'anchorDate')
  const rawShifts = value.shifts
  const rawCycle = value.cycle

  if (typeof locale !== 'string' || !SUPPORTED_LOCALES.has(locale as SupportedLocale)) {
    throw new BackupValidationError('Unsupported locale')
  }
  if (typeof theme !== 'string' || !THEME_MODES.has(theme as ThemeMode)) {
    throw new BackupValidationError('Unsupported theme')
  }
  if (!isIsoDate(anchorDate)) throw new BackupValidationError('Invalid anchor date')
  if (value.weekStartsOn !== 1) throw new BackupValidationError('Unsupported week start')
  if (!Array.isArray(rawShifts) || rawShifts.length === 0) {
    throw new BackupValidationError('At least one shift is required')
  }
  if (!Array.isArray(rawCycle) || rawCycle.length === 0) {
    throw new BackupValidationError('Cycle cannot be empty')
  }

  const shifts = rawShifts.map(parseShift)
  const ids = new Set(shifts.map((shift) => shift.id))
  if (ids.size !== shifts.length) throw new BackupValidationError('Duplicate shift ids')

  const cycle = rawCycle.map((item) => {
    if (typeof item !== 'string' || !ids.has(item)) {
      throw new BackupValidationError('Cycle contains an unknown shift')
    }
    return item
  })

  return {
    schemaVersion: 1,
    title: title || 'Motiva Shift',
    locale: locale as SupportedLocale,
    theme: theme as ThemeMode,
    anchorDate,
    weekStartsOn: 1,
    shifts,
    cycle,
  }
}

function parseOverride(value: unknown, knownShiftIds: ReadonlySet<string>): DayOverride {
  if (!isRecord(value)) throw new BackupValidationError('Invalid day override')

  const date = requireString(value, 'date')
  const shiftIdValue = value.shiftId
  const note = requireString(value, 'note')
  const updatedAt = requireString(value, 'updatedAt')

  if (!isIsoDate(date)) throw new BackupValidationError('Invalid override date')
  if (shiftIdValue !== null && typeof shiftIdValue !== 'string') {
    throw new BackupValidationError('Invalid override shift')
  }
  if (typeof shiftIdValue === 'string' && !knownShiftIds.has(shiftIdValue)) {
    throw new BackupValidationError('Override contains an unknown shift')
  }
  if (typeof value.isHoliday !== 'boolean') {
    throw new BackupValidationError('Invalid holiday flag')
  }
  if (Number.isNaN(Date.parse(updatedAt))) {
    throw new BackupValidationError('Invalid override timestamp')
  }

  return {
    date,
    shiftId: shiftIdValue,
    isHoliday: value.isHoliday,
    note,
    updatedAt,
  }
}

export function parseBackupDocument(value: unknown): BackupDocument {
  if (!isRecord(value)) throw new BackupValidationError('Invalid backup')
  if (value.product !== 'motiva-shift') throw new BackupValidationError('Unknown product')
  if (value.schemaVersion !== 1) throw new BackupValidationError('Unsupported schema version')

  const config = parseConfig(value.config)
  const rawOverrides = value.overrides
  const exportedAt = requireString(value, 'exportedAt')

  if (!Array.isArray(rawOverrides)) throw new BackupValidationError('Invalid overrides')
  if (Number.isNaN(Date.parse(exportedAt))) {
    throw new BackupValidationError('Invalid export timestamp')
  }

  const shiftIds = new Set(config.shifts.map((shift) => shift.id))
  const overrides = rawOverrides.map((item) => parseOverride(item, shiftIds))
  const dates = new Set(overrides.map((item) => item.date))
  if (dates.size !== overrides.length) {
    throw new BackupValidationError('Duplicate override dates')
  }

  return {
    product: 'motiva-shift',
    schemaVersion: 1,
    exportedAt,
    config,
    overrides,
  }
}
