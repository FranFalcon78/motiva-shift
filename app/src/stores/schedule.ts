import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { createDefaultConfig } from '@/domain/defaults'
import { getTodayIso } from '@/domain/dateUtils'
import { findNextShiftChange, resolveDay } from '@/domain/shiftEngine'
import type {
  AppConfig,
  BackupDocument,
  DayOverride,
  ResolvedDay,
  ShiftDefinition,
} from '@/domain/types'
import { parseBackupDocument } from '@/domain/validation'
import {
  deleteDayOverride,
  loadStoredData,
  replaceAllData,
  saveConfig,
  saveDayOverride,
} from '@/services/database'

const CONFIG_SAVE_DELAY_MS = 250

function recordFromOverrides(overrides: DayOverride[]): Record<string, DayOverride> {
  return Object.fromEntries(overrides.map((item) => [item.date, item]))
}

function createUniqueShiftId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return `shift-${crypto.randomUUID()}`
  }
  return `shift-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export const useScheduleStore = defineStore('schedule', () => {
  const config = ref<AppConfig>(createDefaultConfig())
  const overridesByDate = ref<Record<string, DayOverride>>({})
  const isReady = ref(false)
  const persistenceError = ref<string | null>(null)
  let saveTimer: ReturnType<typeof setTimeout> | null = null

  const overrideMap = computed(
    () => new Map(Object.entries(overridesByDate.value)),
  )

  const workDaysInCycle = computed(() =>
    config.value.cycle.reduce((total, shiftId) => {
      const shift = config.value.shifts.find((candidate) => candidate.id === shiftId)
      return total + (shift?.isWork ? 1 : 0)
    }, 0),
  )

  watch(
    config,
    () => {
      if (!isReady.value) return
      if (saveTimer) clearTimeout(saveTimer)
      saveTimer = setTimeout(() => {
        void saveConfig(config.value).catch((error: unknown) => {
          persistenceError.value = error instanceof Error ? error.message : String(error)
        })
      }, CONFIG_SAVE_DELAY_MS)
    },
    { deep: true },
  )

  async function initialize(): Promise<void> {
    if (isReady.value) return

    try {
      const stored = await loadStoredData()
      config.value = stored.config ?? createDefaultConfig()
      overridesByDate.value = recordFromOverrides(stored.overrides)
      persistenceError.value = null
    } catch (error: unknown) {
      persistenceError.value = error instanceof Error ? error.message : String(error)
      config.value = createDefaultConfig()
      overridesByDate.value = {}
    } finally {
      isReady.value = true
    }
  }

  function resolveDate(date: string): ResolvedDay {
    return resolveDay(date, config.value, overridesByDate.value[date] ?? null)
  }

  function nextShiftChange(date: string): ResolvedDay | null {
    return findNextShiftChange(date, config.value, overrideMap.value)
  }

  function getOverride(date: string): DayOverride | null {
    return overridesByDate.value[date] ?? null
  }

  async function setDayOverride(input: {
    date: string
    shiftId: string | null
    isHoliday: boolean
    note: string
  }): Promise<void> {
    const cleanedNote = input.note.trim()
    const isEmpty = input.shiftId === null && !input.isHoliday && cleanedNote.length === 0

    if (isEmpty) {
      await removeDayOverride(input.date)
      return
    }

    const override: DayOverride = {
      date: input.date,
      shiftId: input.shiftId,
      isHoliday: input.isHoliday,
      note: cleanedNote,
      updatedAt: new Date().toISOString(),
    }

    overridesByDate.value = {
      ...overridesByDate.value,
      [input.date]: override,
    }
    await saveDayOverride(override)
  }

  async function removeDayOverride(date: string): Promise<void> {
    const next = { ...overridesByDate.value }
    delete next[date]
    overridesByDate.value = next
    await deleteDayOverride(date)
  }

  function addShift(label: string, shortLabel: string): string {
    const id = createUniqueShiftId()
    const shift: ShiftDefinition = {
      id,
      labelKey: 'shifts.custom',
      customLabel: label,
      shortLabelKey: 'shiftShort.custom',
      customShortLabel: shortLabel,
      startTime: '08:00',
      endTime: '16:00',
      color: '#64748B',
      isWork: true,
    }

    config.value.shifts.push(shift)
    return id
  }

  function removeShift(shiftId: string): boolean {
    if (config.value.shifts.length <= 1) return false
    if (config.value.cycle.includes(shiftId)) return false

    config.value.shifts = config.value.shifts.filter((shift) => shift.id !== shiftId)
    return true
  }

  function addCycleDay(shiftId?: string): void {
    const fallback = config.value.shifts[0]?.id
    const nextId = shiftId ?? fallback
    if (nextId) config.value.cycle.push(nextId)
  }

  function removeCycleDay(index: number): void {
    if (config.value.cycle.length <= 1) return
    config.value.cycle.splice(index, 1)
  }

  function moveCycleDay(index: number, direction: -1 | 1): void {
    const target = index + direction
    if (target < 0 || target >= config.value.cycle.length) return

    const current = config.value.cycle[index]
    const destination = config.value.cycle[target]
    if (!current || !destination) return

    config.value.cycle[index] = destination
    config.value.cycle[target] = current
  }

  function buildBackup(): BackupDocument {
    return {
      product: 'motiva-shift',
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      config: structuredClone(config.value),
      overrides: structuredClone(Object.values(overridesByDate.value)),
    }
  }

  async function importBackup(value: unknown): Promise<void> {
    const backup = parseBackupDocument(value)
    await replaceAllData(backup.config, backup.overrides)
    config.value = structuredClone(backup.config)
    overridesByDate.value = recordFromOverrides(structuredClone(backup.overrides))
    persistenceError.value = null
  }

  async function resetAll(): Promise<void> {
    const nextConfig = createDefaultConfig(getTodayIso())
    await replaceAllData(nextConfig, [])
    config.value = nextConfig
    overridesByDate.value = {}
    persistenceError.value = null
  }

  return {
    config,
    overridesByDate,
    overrideMap,
    isReady,
    persistenceError,
    workDaysInCycle,
    initialize,
    resolveDate,
    nextShiftChange,
    getOverride,
    setDayOverride,
    removeDayOverride,
    addShift,
    removeShift,
    addCycleDay,
    removeCycleDay,
    moveCycleDay,
    buildBackup,
    importBackup,
    resetAll,
  }
})
