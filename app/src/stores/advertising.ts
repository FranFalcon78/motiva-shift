import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { loadAdConfig, BANNER_HEIGHT_PX } from '../services/advertising/adConfig'
import { NoopAdvertisingProvider } from '../services/advertising/adService'
import { LocalConsentService } from '../services/advertising/consentService'
import type { AdState, AdvertisingConfig, AdvertisingProvider, ConsentService } from '../services/advertising/types'

export const useAdvertisingStore = defineStore('advertising', () => {
  const config = ref<AdvertisingConfig>(loadAdConfig())
  const state = ref<AdState>('disabled')
  const provider = ref<AdvertisingProvider>(new NoopAdvertisingProvider())
  const consent = ref<ConsentService>(new LocalConsentService())

  const bannerActive = computed(() => {
    return config.value.advertisingEnabled
      && !config.value.adsRemoved
      && state.value === 'loaded'
  })

  const bannerHeight = computed(() => {
    return bannerActive.value ? `${BANNER_HEIGHT_PX}px` : '0px'
  })

  const demoActive = computed(() => {
    return config.value.advertisingEnabled
      && !config.value.adsRemoved
      && config.value.demoMode
  })

  const privacyOptionsVisible = computed(() => {
    return config.value.advertisingEnabled
      && !config.value.adsRemoved
      && consent.value.isPrivacyOptionsRequired()
  })

  async function initialize(): Promise<void> {
    if (!config.value.advertisingEnabled || config.value.adsRemoved) {
      state.value = 'disabled'
      return
    }

    try {
      state.value = 'waiting-consent'
      await consent.value.initialize()

      if (!consent.value.canRequestAds()) {
        state.value = 'waiting-consent'
        return
      }

      state.value = 'loading'
      await provider.value.initialize()
      await provider.value.loadBanner()

      if (provider.value.isAvailable()) {
        state.value = 'loaded'
        await provider.value.showBanner()
      } else {
        state.value = 'unavailable'
      }
    } catch {
      state.value = 'failed'
      try { await provider.value.hideBanner() } catch { /* ignore */ }
    }
  }

  async function hideBanner(): Promise<void> {
    try { await provider.value.hideBanner() } catch { /* ignore */ }
  }

  async function removeBanner(): Promise<void> {
    try { await provider.value.removeBanner() } catch { /* ignore */ }
    state.value = 'removed'
  }

  async function showPrivacyOptions(): Promise<void> {
    try { await consent.value.showPrivacyOptions() } catch { /* ignore */ }
  }

  function setAdsRemoved(value: boolean): void {
    config.value.adsRemoved = value
  }

  return {
    config,
    state,
    bannerActive,
    bannerHeight,
    demoActive,
    privacyOptionsVisible,
    initialize,
    hideBanner,
    removeBanner,
    showPrivacyOptions,
    setAdsRemoved,
  }
})
