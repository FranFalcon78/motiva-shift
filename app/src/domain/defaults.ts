import { getTodayIso } from './dateUtils'
import type { AppConfig, ShiftDefinition } from './types'

export const DEFAULT_SHIFT_IDS = {
  afternoon: 'afternoon',
  morning: 'morning',
  night: 'night',
  rest: 'rest',
} as const

export function createDefaultShifts(): ShiftDefinition[] {
  return [
    {
      id: DEFAULT_SHIFT_IDS.afternoon,
      labelKey: 'shifts.afternoon',
      customLabel: '',
      shortLabelKey: 'shiftShort.afternoon',
      customShortLabel: '',
      startTime: '14:00',
      endTime: '22:00',
      color: '#D97706',
      isWork: true,
    },
    {
      id: DEFAULT_SHIFT_IDS.morning,
      labelKey: 'shifts.morning',
      customLabel: '',
      shortLabelKey: 'shiftShort.morning',
      customShortLabel: '',
      startTime: '06:00',
      endTime: '14:00',
      color: '#2563EB',
      isWork: true,
    },
    {
      id: DEFAULT_SHIFT_IDS.night,
      labelKey: 'shifts.night',
      customLabel: '',
      shortLabelKey: 'shiftShort.night',
      customShortLabel: '',
      startTime: '22:00',
      endTime: '06:00',
      color: '#6D5BD0',
      isWork: true,
    },
    {
      id: DEFAULT_SHIFT_IDS.rest,
      labelKey: 'shifts.rest',
      customLabel: '',
      shortLabelKey: 'shiftShort.rest',
      customShortLabel: '',
      startTime: '',
      endTime: '',
      color: '#16856B',
      isWork: false,
    },
  ]
}

export function createDefaultConfig(anchorDate = getTodayIso()): AppConfig {
  return {
    schemaVersion: 1,
    title: 'Motiva Shift',
    locale: 'es',
    theme: 'system',
    anchorDate,
    weekStartsOn: 1,
    shifts: createDefaultShifts(),
    cycle: [
      DEFAULT_SHIFT_IDS.afternoon,
      DEFAULT_SHIFT_IDS.afternoon,
      DEFAULT_SHIFT_IDS.morning,
      DEFAULT_SHIFT_IDS.morning,
      DEFAULT_SHIFT_IDS.night,
      DEFAULT_SHIFT_IDS.night,
      DEFAULT_SHIFT_IDS.rest,
      DEFAULT_SHIFT_IDS.rest,
      DEFAULT_SHIFT_IDS.rest,
      DEFAULT_SHIFT_IDS.rest,
      DEFAULT_SHIFT_IDS.rest,
      DEFAULT_SHIFT_IDS.rest,
    ],
  }
}
