import 'fake-indexeddb/auto'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { clearAppData, loadAppData } from '../data/db'
import { useAppStore } from './app'

const waitForAutosave = () => new Promise((resolve) => setTimeout(resolve, 500))

describe('application store persistence', () => {
  beforeEach(async () => {
    setActivePinia(createPinia())
    await clearAppData()
  })

  afterEach(async () => {
    await clearAppData()
  })

  it('saves reactive profile changes to IndexedDB', async () => {
    const store = useAppStore()
    await store.initialize()

    store.activeSchedule.title = 'Turno de pruebas'
    store.activeSchedule.anchorDate = '2026-02-10'
    await waitForAutosave()

    const saved = await loadAppData()
    expect(saved?.schedules[0].title).toBe('Turno de pruebas')
    expect(saved?.schedules[0].anchorDate).toBe('2026-02-10')
    expect(store.saveState).toBe('saved')
    store.$dispose()
  })

  it('rejects malformed backup files', async () => {
    const store = useAppStore()
    await store.initialize()

    await expect(
      store.importJson(
        JSON.stringify({
          schemaVersion: 1,
          activeScheduleId: 'broken',
          preferences: {},
          schedules: [{ id: 'broken', title: 'Invalid' }],
        }),
      ),
    ).rejects.toThrow('Invalid Motiva Shift backup')
    store.$dispose()
  })

  it('exports and imports a complete backup', async () => {
    const source = useAppStore()
    await source.initialize()
    source.activeSchedule.title = 'Calendario exportado'
    source.setDayOverride('2026-03-04', {
      date: '2026-03-04',
      isHoliday: true,
      holidayName: 'Festivo de prueba',
      note: 'Nota conservada',
    })
    const backup = source.exportJson()
    source.$dispose()

    setActivePinia(createPinia())
    const target = useAppStore()
    await target.initialize()
    await target.importJson(backup)

    expect(target.activeSchedule.title).toBe('Calendario exportado')
    expect(target.activeSchedule.overrides['2026-03-04']).toMatchObject({
      isHoliday: true,
      holidayName: 'Festivo de prueba',
      note: 'Nota conservada',
    })
    target.$dispose()
  })
})
