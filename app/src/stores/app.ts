import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { clearAppData, loadAppData, saveAppData } from '../data/db'
import { createDefaultAppData, createDefaultSchedule } from '../data/defaults'
import type { AppData, DayOverride, ScheduleProfile, ShiftType } from '../types/domain'
import { isValidDateKey } from '../utils/date'
import { createId } from '../utils/id'

export type SaveState = 'idle' | 'saving' | 'saved' | 'error'

function browserLocale(): string {
  if (typeof navigator === 'undefined') return 'es'
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es'
}

function clone<T>(value: T): T {
  // Pinia exposes reactive proxies, which structuredClone cannot clone directly.
  // The persisted model contains JSON-safe values only.
  return JSON.parse(JSON.stringify(value)) as T
}

function normalizeData(input: AppData): AppData {
  const data = clone(input)
  data.schemaVersion = 1
  data.preferences ??= createDefaultAppData(browserLocale()).preferences
  data.preferences.locale ||= 'es'
  data.preferences.theme ||= 'system'
  data.preferences.weekStartsOn = data.preferences.weekStartsOn === 0 ? 0 : 1
  data.preferences.showTimes ??= true
  data.preferences.calendarDensity ??= 'comfortable'
  data.preferences.useIndividualColors ??= false
  data.schedules ??= []

  if (data.schedules.length === 0) {
    const schedule = createDefaultSchedule(data.preferences.locale)
    data.schedules.push(schedule)
    data.activeScheduleId = schedule.id
  }

  if (!data.schedules.some((schedule) => schedule.id === data.activeScheduleId)) {
    data.activeScheduleId = data.schedules[0].id
  }

  for (const schedule of data.schedules) {
    schedule.organization ??= ''
    schedule.accentColor ||= '#4F46E5'
    schedule.shifts ??= []
    schedule.cycle ??= []
    schedule.overrides ??= {}
    schedule.createdAt ||= new Date().toISOString()
    schedule.updatedAt ||= schedule.createdAt
  }

  return data
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function isLocalizedText(value: unknown): boolean {
  return isRecord(value) && Object.values(value).every((entry) => typeof entry === 'string')
}

function isShiftType(value: unknown): boolean {
  if (!isRecord(value)) return false
  return (
    typeof value.id === 'string' &&
    value.id.length > 0 &&
    isLocalizedText(value.names) &&
    isLocalizedText(value.abbreviations) &&
    typeof value.startTime === 'string' &&
    typeof value.endTime === 'string' &&
    typeof value.color === 'string' &&
    typeof value.isRest === 'boolean'
  )
}

function isCycleEntry(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    value.id.length > 0 &&
    typeof value.shiftTypeId === 'string' &&
    value.shiftTypeId.length > 0
  )
}

function isDayOverride(value: unknown): boolean {
  if (!isRecord(value)) return false
  return (
    typeof value.date === 'string' &&
    isValidDateKey(value.date) &&
    (value.shiftTypeId === undefined || typeof value.shiftTypeId === 'string') &&
    typeof value.isHoliday === 'boolean' &&
    (value.holidayName === undefined || typeof value.holidayName === 'string') &&
    (value.note === undefined || typeof value.note === 'string')
  )
}

function isScheduleProfile(value: unknown): boolean {
  if (!isRecord(value)) return false
  return (
    typeof value.id === 'string' &&
    value.id.length > 0 &&
    typeof value.title === 'string' &&
    typeof value.organization === 'string' &&
    typeof value.anchorDate === 'string' &&
    isValidDateKey(value.anchorDate) &&
    typeof value.accentColor === 'string' &&
    Array.isArray(value.shifts) &&
    value.shifts.length > 0 &&
    value.shifts.every(isShiftType) &&
    Array.isArray(value.cycle) &&
    value.cycle.every(isCycleEntry) &&
    isRecord(value.overrides) &&
    Object.values(value.overrides).every(isDayOverride) &&
    typeof value.createdAt === 'string' &&
    typeof value.updatedAt === 'string'
  )
}

function isPreferences(value: unknown): boolean {
  if (!isRecord(value)) return false
  return (
    typeof value.locale === 'string' &&
    ['system', 'light', 'dark'].includes(String(value.theme)) &&
    (value.weekStartsOn === 0 || value.weekStartsOn === 1) &&
    typeof value.showTimes === 'boolean' &&
    ['comfortable', 'compact'].includes(String(value.calendarDensity))
  )
}

function isAppData(value: unknown): value is AppData {
  if (!isRecord(value)) return false
  return (
    value.schemaVersion === 1 &&
    typeof value.activeScheduleId === 'string' &&
    Array.isArray(value.schedules) &&
    value.schedules.length > 0 &&
    value.schedules.every(isScheduleProfile) &&
    isPreferences(value.preferences)
  )
}

export const useAppStore = defineStore('app', () => {
  const appData = ref<AppData>(createDefaultAppData(browserLocale()))
  const isReady = ref(false)
  const saveState = ref<SaveState>('idle')
  const lastSavedAt = ref<Date | null>(null)
  let saveTimer: ReturnType<typeof setTimeout> | undefined

  const activeSchedule = computed<ScheduleProfile>(() => {
    return (
      appData.value.schedules.find(
        (schedule) => schedule.id === appData.value.activeScheduleId,
      ) ?? appData.value.schedules[0]
    )
  })

  function queueSave(): void {
    if (!isReady.value) return
    if (saveTimer) clearTimeout(saveTimer)

    saveTimer = setTimeout(async () => {
      try {
        saveState.value = 'saving'
        await saveAppData(clone(appData.value))
        lastSavedAt.value = new Date()
        saveState.value = 'saved'
      } catch (error) {
        console.error('Could not save Motiva Shift data', error)
        saveState.value = 'error'
      }
    }, 350)
  }

  watch(appData, queueSave, { deep: true })

  async function initialize(): Promise<void> {
    try {
      const stored = await loadAppData()
      appData.value = stored ? normalizeData(stored) : createDefaultAppData(browserLocale())
      isReady.value = true
      if (!stored) queueSave()
    } catch (error) {
      console.error('Could not load Motiva Shift data', error)
      appData.value = createDefaultAppData(browserLocale())
      isReady.value = true
      saveState.value = 'error'
    }
  }

  function setActiveSchedule(id: string): void {
    if (appData.value.schedules.some((schedule) => schedule.id === id)) {
      appData.value.activeScheduleId = id
    }
  }

  function addSchedule(duplicateCurrent = false): ScheduleProfile {
    const locale = appData.value.preferences.locale
    let schedule: ScheduleProfile

    if (duplicateCurrent) {
      schedule = clone(activeSchedule.value)
      schedule.id = createId('schedule')
      schedule.title = `${schedule.title} · ${locale === 'es' ? 'Copia' : 'Copy'}`
      schedule.createdAt = new Date().toISOString()
      schedule.updatedAt = schedule.createdAt
    } else {
      const number = appData.value.schedules.length + 1
      schedule = createDefaultSchedule(
        locale,
        locale === 'es' ? `Mi turno ${number}` : `My shift ${number}`,
      )
    }

    appData.value.schedules.push(schedule)
    appData.value.activeScheduleId = schedule.id
    return schedule
  }

  function deleteSchedule(id: string): boolean {
    if (appData.value.schedules.length <= 1) return false
    const index = appData.value.schedules.findIndex((schedule) => schedule.id === id)
    if (index < 0) return false

    appData.value.schedules.splice(index, 1)
    if (appData.value.activeScheduleId === id) {
      appData.value.activeScheduleId = appData.value.schedules[Math.max(0, index - 1)].id
    }
    return true
  }

  function addShift(): ShiftType {
    const shift: ShiftType = {
      id: createId('shift'),
      names: { es: 'Nuevo turno', en: 'New shift' },
      abbreviations: { es: 'NT', en: 'NS' },
      startTime: '08:00',
      endTime: '16:00',
      color: '#14B8A6',
      isRest: false,
    }
    activeSchedule.value.shifts.push(shift)
    return shift
  }

  function removeShift(shiftId: string): boolean {
    const schedule = activeSchedule.value
    if (schedule.shifts.length <= 1) return false

    const replacement = schedule.shifts.find((shift) => shift.id !== shiftId)
    if (!replacement) return false

    schedule.shifts = schedule.shifts.filter((shift) => shift.id !== shiftId)
    for (const entry of schedule.cycle) {
      if (entry.shiftTypeId === shiftId) entry.shiftTypeId = replacement.id
    }
    for (const override of Object.values(schedule.overrides)) {
      if (override.shiftTypeId === shiftId) override.shiftTypeId = replacement.id
    }
    return true
  }

  function addCycleDay(): void {
    const schedule = activeSchedule.value
    const shiftTypeId =
      schedule.cycle.at(-1)?.shiftTypeId ?? schedule.shifts[0]?.id ?? ''
    if (!shiftTypeId) return
    schedule.cycle.push({ id: createId('cycle'), shiftTypeId })
  }

  function moveCycleDay(index: number, direction: -1 | 1): void {
    const cycle = activeSchedule.value.cycle
    const target = index + direction
    if (index < 0 || target < 0 || index >= cycle.length || target >= cycle.length) return
    const [entry] = cycle.splice(index, 1)
    cycle.splice(target, 0, entry)
  }

  function removeCycleDay(index: number): void {
    activeSchedule.value.cycle.splice(index, 1)
  }

  function applyAmericanPreset(): void {
    const schedule = activeSchedule.value
    const preset = createDefaultSchedule(appData.value.preferences.locale, schedule.title)
    schedule.shifts = preset.shifts
    schedule.cycle = preset.cycle
    const validShiftIds = new Set(schedule.shifts.map((shift) => shift.id))
    for (const override of Object.values(schedule.overrides)) {
      if (override.shiftTypeId && !validShiftIds.has(override.shiftTypeId)) {
        delete override.shiftTypeId
      }
    }
  }

  function setDayOverride(date: string, value: DayOverride): void {
    activeSchedule.value.overrides[date] = value
  }

  function removeDayOverride(date: string): void {
    delete activeSchedule.value.overrides[date]
  }

  function exportJson(): string {
    return JSON.stringify(appData.value, null, 2)
  }

  async function importJson(raw: string): Promise<void> {
    const parsed: unknown = JSON.parse(raw)
    if (!isAppData(parsed)) throw new Error('Invalid Motiva Shift backup')
    appData.value = normalizeData(parsed)
    await saveAppData(clone(appData.value))
    lastSavedAt.value = new Date()
    saveState.value = 'saved'
  }

  async function reset(): Promise<void> {
    if (saveTimer) clearTimeout(saveTimer)
    await clearAppData()
    appData.value = createDefaultAppData(appData.value.preferences.locale)
    await saveAppData(clone(appData.value))
    lastSavedAt.value = new Date()
    saveState.value = 'saved'
  }

  return {
    appData,
    activeSchedule,
    isReady,
    saveState,
    lastSavedAt,
    initialize,
    setActiveSchedule,
    addSchedule,
    deleteSchedule,
    addShift,
    removeShift,
    addCycleDay,
    moveCycleDay,
    removeCycleDay,
    applyAmericanPreset,
    setDayOverride,
    removeDayOverride,
    exportJson,
    importJson,
    reset,
  }
})
