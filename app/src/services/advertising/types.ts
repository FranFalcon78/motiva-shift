export type AdState = 'disabled' | 'waiting-consent' | 'loading' | 'loaded' | 'unavailable' | 'failed' | 'removed'

export type AdProvider = 'admob' | 'none'

export type BannerPosition = 'above-bottom-navigation' | 'below-content'

export interface AdvertisingConfig {
  advertisingEnabled: boolean
  demoMode: boolean
  provider: AdProvider
  placement: 'bottom'
  testMode: boolean
  adsRemoved: boolean
  consentRequired: boolean
  bannerPosition: BannerPosition
  bannerVisible: boolean
  bannerReservedHeight: number
}

export interface AdvertisingProvider {
  initialize(): Promise<void>
  loadBanner(): Promise<void>
  showBanner(): Promise<void>
  hideBanner(): Promise<void>
  removeBanner(): Promise<void>
  isAvailable(): boolean
}

export interface ConsentService {
  initialize(): Promise<void>
  canRequestAds(): boolean
  isPrivacyOptionsRequired(): boolean
  showPrivacyOptions(): Promise<void>
  resetConsentForTesting?(): Promise<void>
}
