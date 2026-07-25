<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
const version = __APP_VERSION__

function list(key: string): string[] {
  return tm(key) as string[]
}
</script>

<template>
  <div class="page about-page">
    <section class="about-hero">
      <div class="about-hero__mark" aria-hidden="true">
        <svg viewBox="0 0 48 48">
          <rect x="4" y="4" width="40" height="40" rx="10" fill="currentColor" />
          <path d="M24 12v12l8 5" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
      <p class="section-eyebrow">{{ t('about.version', { version }) }}</p>
      <h1>{{ t('about.title') }}</h1>
      <p>{{ t('about.description') }}</p>
    </section>

    <section class="settings-card">
      <h2>{{ t('about.currentTitle') }}</h2>
      <ul class="feature-list">
        <li v-for="item in list('about.currentItems')" :key="item">{{ item }}</li>
      </ul>
    </section>

    <section class="settings-card">
      <h2>{{ t('about.nextTitle') }}</h2>
      <ul class="feature-list feature-list--muted">
        <li v-for="item in list('about.nextItems')" :key="item">{{ item }}</li>
      </ul>
    </section>

    <section class="settings-card prose-card">
      <h2>{{ t('about.privacyTitle') }}</h2>
      <p>{{ t('about.privacy') }}</p>
    </section>
  </div>
</template>
