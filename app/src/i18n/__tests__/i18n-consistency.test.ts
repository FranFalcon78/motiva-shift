import { describe, expect, it } from 'vitest'
import es from '../../i18n/locales/es.json'
import en from '../../i18n/locales/en.json'

function getKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = []
  for (const [key, value] of Object.entries(obj)) {
    if (key === '_meta') continue
    const path = prefix ? `${prefix}.${key}` : key
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      keys.push(...getKeys(value as Record<string, unknown>, path))
    } else {
      keys.push(path)
    }
  }
  return keys.sort()
}

describe('i18n locale consistency', () => {
  it('all locales have the same functional keys as Spanish (excluding _meta)', () => {
    const esKeys = getKeys(es as unknown as Record<string, unknown>)
    const enKeys = getKeys(en as unknown as Record<string, unknown>)

    const missingInEn = esKeys.filter((k) => !enKeys.includes(k))
    const extraInEn = enKeys.filter((k) => !esKeys.includes(k))

    expect(missingInEn).toEqual([])
    expect(extraInEn).toEqual([])
  })

  it('every locale has a valid _meta section', () => {
    for (const locale of [es, en]) {
      const meta = (locale as Record<string, unknown>)._meta as Record<string, unknown>
      expect(meta).toBeDefined()
      expect(typeof meta.code).toBe('string')
      expect(typeof meta.nativeName).toBe('string')
      expect(['ltr', 'rtl']).toContain(meta.dir)
    }
  })
})
