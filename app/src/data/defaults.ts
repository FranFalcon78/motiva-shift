import type { AppData, ScheduleProfile, ShiftType } from '../types/domain'
import { toDateKey } from '../utils/date'
import { createId } from '../utils/id'

const MORNING_ID = 'shift-morning'
const AFTERNOON_ID = 'shift-afternoon'
const NIGHT_ID = 'shift-night'
const REST_ID = 'shift-rest'

const WORK_COLOR = '#4F46E5'
const REST_COLOR = '#94A3B8'

function defaultShifts(): ShiftType[] {
  return [
    {
      id: MORNING_ID,
      names: { es: 'Mañana', en: 'Morning' },
      abbreviations: { es: 'M', en: 'M' },
      startTime: '06:00',
      endTime: '14:00',
      color: WORK_COLOR,
      isRest: false,
    },
    {
      id: AFTERNOON_ID,
      names: { es: 'Tarde', en: 'Afternoon' },
      abbreviations: { es: 'T', en: 'A' },
      startTime: '14:00',
      endTime: '22:00',
      color: WORK_COLOR,
      isRest: false,
    },
    {
      id: NIGHT_ID,
      names: { es: 'Noche', en: 'Night' },
      abbreviations: { es: 'N', en: 'N' },
      startTime: '22:00',
      endTime: '06:00',
      color: WORK_COLOR,
      isRest: false,
    },
    {
      id: REST_ID,
      names: { es: 'Libre', en: 'Rest' },
      abbreviations: { es: 'L', en: 'R' },
      startTime: '',
      endTime: '',
      color: REST_COLOR,
      isRest: true,
    },
  ]
}

export function createAmericanCycle() {
  const sequence = [
    AFTERNOON_ID,
    AFTERNOON_ID,
    MORNING_ID,
    MORNING_ID,
    NIGHT_ID,
    NIGHT_ID,
    REST_ID,
    REST_ID,
    REST_ID,
    REST_ID,
    REST_ID,
    REST_ID,
  ]

  return sequence.map((shiftTypeId) => ({ id: createId('cycle'), shiftTypeId }))
}

export function createDefaultSchedule(locale = 'es', title?: string): ScheduleProfile {
  const now = new Date().toISOString()
  return {
    id: createId('schedule'),
    title: title ?? (locale.startsWith('es') ? 'Mi turno' : 'My shift'),
    organization: 'Motiva Shift',
    anchorDate: toDateKey(new Date()),
    accentColor: '#4F46E5',
    shifts: defaultShifts(),
    cycle: createAmericanCycle(),
    overrides: {},
    createdAt: now,
    updatedAt: now,
  }
}

export function createDefaultAppData(locale = 'es'): AppData {
  const schedule = createDefaultSchedule(locale)
  return {
    schemaVersion: 1,
    activeScheduleId: schedule.id,
    schedules: [schedule],
    preferences: {
      locale: locale.startsWith('en') ? 'en' : 'es',
      theme: 'system',
      weekStartsOn: 1,
      showTimes: false,
      calendarDensity: 'comfortable',
      useIndividualColors: false,
    },
  }
}
