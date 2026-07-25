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
  const enabled = envBool('VITE_ADVERTISING_ENABLED', false)

  if (enabled && import.meta.env.PROD) {
    console.error(
      '[Motiva Shift] ADVERTISING IS ENABLED IN PRODUCTION BUILD. ' +
      'This requires a native AdMob provider and Google UMP consent. ' +
      'Set VITE_ADVERTISING_ENABLED=false for production builds.',
    )
  }

  return {
    advertisingEnabled: enabled,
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
