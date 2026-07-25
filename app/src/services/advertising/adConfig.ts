import type { AdvertisingConfig } from './types'

function envBool(key: string, fallback: boolean): boolean {
  const raw = import.meta.env[key]
  if (raw === undefined) return fallback
  return raw === 'true' || raw === '1'
}

function envString(key: string, fallback: string): string {
  return import.meta.env[key] ?? fallback
}

export function loadAdConfig(): AdvertisingConfig {
  return {
    advertisingEnabled: envBool('VITE_ADVERTISING_ENABLED', false),
    demoMode: envBool('VITE_AD_DEMO_MODE', false),
    provider: envString('VITE_AD_PROVIDER', 'admob') as AdvertisingConfig['provider'],
    placement: 'bottom',
    testMode: envBool('VITE_AD_TEST_MODE', true),
    adsRemoved: false,
    consentRequired: false,
    bannerPosition: 'above-bottom-navigation',
    bannerVisible: false,
    bannerReservedHeight: 0,
  }
}

export const BANNER_HEIGHT_PX = 56
