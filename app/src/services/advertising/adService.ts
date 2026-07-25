import type { AdvertisingProvider } from './types'

export class NoopAdvertisingProvider implements AdvertisingProvider {
  private available = false

  async initialize(): Promise<void> {
    this.available = false
  }

  async loadBanner(): Promise<void> {
    this.available = false
  }

  async showBanner(): Promise<void> {
    // noop
  }

  async hideBanner(): Promise<void> {
    // noop
  }

  async removeBanner(): Promise<void> {
    this.available = false
  }

  isAvailable(): boolean {
    return this.available
  }
}
