import Dexie, { type EntityTable } from 'dexie'
import type { AppData } from '../types/domain'

interface StateRecord {
  key: string
  value: AppData
  updatedAt: string
}

class MotivaShiftDatabase extends Dexie {
  state!: EntityTable<StateRecord, 'key'>

  constructor() {
    super('motiva-shift')
    this.version(1).stores({
      state: 'key, updatedAt',
    })
  }
}

const database = new MotivaShiftDatabase()
const MAIN_STATE_KEY = 'main'

export async function loadAppData(): Promise<AppData | null> {
  const record = await database.state.get(MAIN_STATE_KEY)
  return record?.value ?? null
}

export async function saveAppData(value: AppData): Promise<void> {
  await database.state.put({
    key: MAIN_STATE_KEY,
    value,
    updatedAt: new Date().toISOString(),
  })
}

export async function clearAppData(): Promise<void> {
  await database.state.delete(MAIN_STATE_KEY)
}
