/**
 * Central i18n loader.
 *
 * To add a new language:
 * 1. Copy `es.json` or `en.json` to a new file in `./locales/`.
 * 2. Translate all values.
 * 3. Set `_meta.code` (e.g. "fr"), `_meta.nativeName` (e.g. "Français"), `_meta.dir` ("ltr" or "rtl").
 * That's it — the selector, detection, and direction are automatic.
 */
import { createI18n } from 'vue-i18n'

const localeModules = import.meta.glob('./locales/*.json', { eager: true })

export interface LocaleMeta {
  code: string
  nativeName: string
  dir: 'ltr' | 'rtl'
}

interface LocaleFile {
  _meta?: LocaleMeta
  [key: string]: unknown
}

function isLocaleFile(value: unknown): value is LocaleFile {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

const messages: Record<string, Record<string, unknown>> = {}
const localeMetaMap: Record<string, LocaleMeta> = {}

for (const [path, mod] of Object.entries(localeModules)) {
  const filename = path.split('/').pop()?.replace('.json', '') ?? ''
  const data = (mod as { default?: unknown }).default ?? mod
  if (!isLocaleFile(data)) continue
  const { _meta, ...rest } = data
  messages[filename] = rest
  if (_meta && typeof _meta.code === 'string') {
    localeMetaMap[filename] = _meta as LocaleMeta
  } else {
    localeMetaMap[filename] = { code: filename, nativeName: filename, dir: 'ltr' }
  }
}

export const availableLocales = Object.keys(messages)
export type AvailableLocale = (typeof availableLocales)[number]

export function getLocaleMeta(code: string): LocaleMeta {
  return localeMetaMap[code] ?? { code, nativeName: code, dir: 'ltr' }
}

export function getLocaleList(): Array<{ code: string; nativeName: string; dir: 'ltr' | 'rtl' }> {
  return availableLocales.map((code) => getLocaleMeta(code))
}

function detectLocale(): AvailableLocale {
  if (typeof navigator === 'undefined') return 'es'
  const full = (navigator.language ?? '').toLowerCase()
  const prefix = full.split('-')[0]
  if (availableLocales.includes(full)) return full as AvailableLocale
  if (availableLocales.includes(prefix)) return prefix as AvailableLocale
  return 'es'
}

export function getInitialLocale(): AvailableLocale {
  try {
    const stored = localStorage.getItem('motiva-shift-locale')
    if (stored && availableLocales.includes(stored)) {
      return stored as AvailableLocale
    }
  } catch {
    // localStorage unavailable
  }
  return detectLocale()
}

export function saveLocalePreference(locale: string): void {
  try {
    localStorage.setItem('motiva-shift-locale', locale)
  } catch {
    // localStorage unavailable
  }
}

export const i18n = createI18n({
  legacy: false,
  locale: getInitialLocale(),
  fallbackLocale: 'es',
  messages: messages as Record<string, Record<string, never>>,
  missingWarn: false,
  fallbackWarn: false,
})
