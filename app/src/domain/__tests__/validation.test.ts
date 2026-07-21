import { describe, expect, it } from 'vitest'
import { createDefaultConfig } from '../defaults'
import { BackupValidationError, parseBackupDocument } from '../validation'

describe('backup validation', () => {
  it('accepts a valid backup', () => {
    const value = {
      product: 'motiva-shift',
      schemaVersion: 1,
      exportedAt: '2026-07-21T12:00:00.000Z',
      config: createDefaultConfig('2026-07-21'),
      overrides: [],
    }

    expect(parseBackupDocument(value).config.cycle).toHaveLength(12)
  })

  it('rejects a cycle with an unknown shift', () => {
    const config = createDefaultConfig('2026-07-21')
    config.cycle = ['unknown']

    expect(() =>
      parseBackupDocument({
        product: 'motiva-shift',
        schemaVersion: 1,
        exportedAt: '2026-07-21T12:00:00.000Z',
        config,
        overrides: [],
      }),
    ).toThrow(BackupValidationError)
  })
})
