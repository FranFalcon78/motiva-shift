<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { RouterLink, RouterView } from 'vue-router'
import { useAppStore } from '../stores/app'
import { useAdvertisingStore } from '../stores/advertising'
import AdBannerSlot from './advertising/AdBannerSlot.vue'

const store = useAppStore()
const { activeSchedule } = storeToRefs(store)
const { t } = useI18n()
const adStore = useAdvertisingStore()

onMounted(() => {
  adStore.initialize()
})
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <div class="topbar__inner">
        <RouterLink class="brand" to="/" aria-label="Motiva Shift">
          <span class="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 48 48" role="img">
              <path d="M24 5.5a18.5 18.5 0 1 0 18.5 18.5A18.52 18.52 0 0 0 24 5.5Zm0 31A12.5 12.5 0 1 1 36.5 24 12.52 12.52 0 0 1 24 36.5Z" />
              <path d="M24 11v13l8.5 5" />
            </svg>
          </span>
          <span class="brand__copy">
            <strong>{{ activeSchedule.title }}</strong>
            <small>{{ activeSchedule.organization || t('app.name') }}</small>
          </span>
        </RouterLink>
      </div>
    </header>

    <main class="app-main">
      <RouterView />
    </main>

    <AdBannerSlot />

    <nav class="bottom-nav" :aria-label="t('app.name')">
      <RouterLink to="/" class="bottom-nav__item">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5Z" />
          <path d="M9 21V12h6v9" />
        </svg>
        <span>{{ t('nav.home') }}</span>
      </RouterLink>
      <RouterLink to="/calendar" class="bottom-nav__item">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 2v3M18 2v3M3.5 9h17M5.5 4h13a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
          <path d="M7.5 13h2M14.5 13h2M7.5 17h2M14.5 17h2" />
        </svg>
        <span>{{ t('nav.calendar') }}</span>
      </RouterLink>
      <RouterLink to="/settings" class="bottom-nav__item">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 15.5A3.5 3.5 0 1 0 12 8a3.5 3.5 0 0 0 0 7.5Z" />
          <path d="m19.4 15 .1.1 1.3 2.2-2.5 2.5-2.2-1.3-.2-.1a8.8 8.8 0 0 1-2.1.9V21h-4v-2.7a8.8 8.8 0 0 1-2.1-.9l-.2.1-2.2 1.3L3 17.3l1.3-2.2.1-.1a8.8 8.8 0 0 1-.9-2.1H1v-4h2.5a8.8 8.8 0 0 1 .9-2.1l-.1-.2L3 4.4 5.8 1.6 8 2.9l.2.1a8.8 8.8 0 0 1 2.1-.9V0h4v2.1a8.8 8.8 0 0 1 2.1.9l.2-.1 2.2-1.3 2.8 2.8-1.3 2.2-.1.2a8.8 8.8 0 0 1 .9 2.1H23v4h-2.8a8.8 8.8 0 0 1-.8 2.1Z" transform="scale(.83) translate(2.4 2.4)" />
        </svg>
        <span>{{ t('nav.settings') }}</span>
      </RouterLink>
      <RouterLink to="/about" class="bottom-nav__item">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M12 10.8V17M12 7.2v.2" />
        </svg>
        <span>{{ t('nav.about') }}</span>
      </RouterLink>
    </nav>

    <div id="app-overlay-root" class="app-overlay-root"></div>
  </div>
</template>
