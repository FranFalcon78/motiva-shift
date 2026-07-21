import Dexie, { type EntityTable } from 'dexie'
import type { AppConfig, DayOverride } from '@/domain/types'

interface SettingsRow {
  id: 'main'
  config: AppConfig
}

class MotivaShiftDatabase extends Dexie {
  settings!: EntityTable<SettingsRow, 'id'>
  overrides!: EntityTable<DayOverride, 'date'>

  constructor() {
    super('motiva-shift')
    this.version(1).stores({
      settings: 'id',
      overrides: 'date, updatedAt',
    })
  }
}

export const database = new MotivaShiftDatabase()

export async function loadStoredData(): Promise<{
  config: AppConfig | null
  overrides: DayOverride[]
}> {
  const [settings, overrides] = await Promise.all([
    database.settings.get('main'),
    database.overrides.toArray(),
  ])

  return {
    config: settings?.config ?? null,
    overrides,
  }
}

export async function saveConfig(config: AppConfig): Promise<void> {
  await database.settings.put({ id: 'main', config: structuredClone(config) })
}

export async function saveDayOverride(override: DayOverride): Promise<void> {
  await database.overrides.put(structuredClone(override))
}

export async function deleteDayOverride(date: string): Promise<void> {
  await database.overrides.delete(date)
}

export async function replaceAllData(
  config: AppConfig,
  overrides: DayOverride[],
): Promise<void> {
  await database.transaction('rw', database.settings, database.overrides, async () => {
    await database.settings.put({ id: 'main', config: structuredClone(config) })
    await database.overrides.clear()
    if (overrides.length > 0) {
      await database.overrides.bulkPut(structuredClone(overrides))
    }
  })
}
