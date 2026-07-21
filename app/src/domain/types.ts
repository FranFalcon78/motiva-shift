export type SupportedLocale = 'es' | 'en'
export type ThemeMode = 'system' | 'light' | 'dark'

export interface ShiftDefinition {
  id: string
  labelKey: string
  customLabel: string
  shortLabelKey: string
  customShortLabel: string
  startTime: string
  endTime: string
  color: string
  isWork: boolean
}

export interface AppConfig {
  schemaVersion: 1
  title: string
  locale: SupportedLocale
  theme: ThemeMode
  anchorDate: string
  weekStartsOn: 1
  shifts: ShiftDefinition[]
  cycle: string[]
}

export interface DayOverride {
  date: string
  shiftId: string | null
  isHoliday: boolean
  note: string
  updatedAt: string
}

export interface BackupDocument {
  product: 'motiva-shift'
  schemaVersion: 1
  exportedAt: string
  config: AppConfig
  overrides: DayOverride[]
}

export interface ResolvedDay {
  date: string
  scheduledShift: ShiftDefinition
  effectiveShift: ShiftDefinition
  override: DayOverride | null
  isOverridden: boolean
  isHoliday: boolean
  note: string
}
