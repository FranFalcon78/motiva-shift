import type { ConsentService } from './types'

/**
 * Provisional consent service.
 * When real AdMob + Google UMP is integrated on Android,
 * this will be replaced by the UMP SDK consent flow.
 *
 * Sequence: initialize → show form if needed → canRequestAds → init AdMob → load banner → show banner
 */
export class LocalConsentService implements ConsentService {
  private consentGiven = false

  async initialize(): Promise<void> {
    // No real consent flow in web mode.
    // When advertising is disabled, canRequestAds returns false.
    this.consentGiven = false
  }

  canRequestAds(): boolean {
    return this.consentGiven
  }

  isPrivacyOptionsRequired(): boolean {
    return false
  }

  async showPrivacyOptions(): Promise<void> {
    // No-op in web mode. Future: open UMP privacy form on Android.
  }

  async resetConsentForTesting(): Promise<void> {
    this.consentGiven = false
  }
}
