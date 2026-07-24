import type { LocalizedText } from '../types/domain'

export function localizedText(
  values: LocalizedText | undefined,
  locale: string,
  fallback = '',
): string {
  if (!values) return fallback

  return (
    values[locale] ||
    values[locale.split('-')[0]] ||
    values.es ||
    values.en ||
    Object.values(values).find(Boolean) ||
    fallback
  )
}

export function directionForLocale(locale: string): 'ltr' | 'rtl' {
  const base = locale.toLowerCase().split('-')[0]
  return ['ar', 'fa', 'he', 'ur'].includes(base) ? 'rtl' : 'ltr'
}
