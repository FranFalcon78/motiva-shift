export type ThemeMode = 'system' | 'light' | 'dark'
export type WeekStart = 0 | 1

export interface LocalizedText {
  [locale: string]: string
}

export interface ShiftType {
  id: string
  names: LocalizedText
  abbreviations: LocalizedText
  startTime: string
  endTime: string
  color: string
  isRest: boolean
}

export interface CycleEntry {
  id: string
  shiftTypeId: string
}

export interface DayOverride {
  date: string
  /** Undefined means: keep the shift calculated by the cycle. */
  shiftTypeId?: string
  isHoliday: boolean
  holidayName?: string
  note?: string
}

export interface ScheduleProfile {
  id: string
  title: string
  organization: string
  anchorDate: string
  accentColor: string
  shifts: ShiftType[]
  cycle: CycleEntry[]
  overrides: Record<string, DayOverride>
  createdAt: string
  updatedAt: string
}

export interface AppPreferences {
  locale: string
  theme: ThemeMode
  weekStartsOn: WeekStart
  showTimes: boolean
  calendarDensity: 'comfortable' | 'compact'
  useIndividualColors: boolean
}

export interface AppData {
  schemaVersion: 1
  activeScheduleId: string
  schedules: ScheduleProfile[]
  preferences: AppPreferences
}

export interface ResolvedDay {
  date: string
  cycleIndex: number | null
  shift: ShiftType | null
  override: DayOverride | null
  isOverridden: boolean
  isHoliday: boolean
  holidayName: string
  note: string
}
