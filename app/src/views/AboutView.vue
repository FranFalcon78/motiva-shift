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
          <path d="M24 5.5a18.5 18.5 0 1 0 18.5 18.5A18.52 18.52 0 0 0 24 5.5Zm0 31A12.5 12.5 0 1 1 36.5 24 12.52 12.52 0 0 1 24 36.5Z" />
          <path d="M24 11v13l8.5 5" />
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

    <section class="settings-card prose-card prose-card--notice">
      <h2>{{ t('about.disclaimerTitle') }}</h2>
      <p>{{ t('about.disclaimer') }}</p>
    </section>
  </div>
</template>
