<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import AppShell from './components/AppShell.vue'
import { useAppStore } from './stores/app'
import { directionForLocale } from './utils/localization'

const store = useAppStore()
const { appData, activeSchedule, isReady } = storeToRefs(store)
const { locale } = useI18n()
const media = window.matchMedia('(prefers-color-scheme: dark)')

const resolvedTheme = computed(() => {
  if (appData.value.preferences.theme === 'system') {
    return media.matches ? 'dark' : 'light'
  }
  return appData.value.preferences.theme
})

function applyDocumentPreferences(): void {
  const currentLocale = appData.value.preferences.locale || 'es'
  locale.value = currentLocale
  document.documentElement.lang = currentLocale
  document.documentElement.dir = directionForLocale(currentLocale)
  document.documentElement.dataset.theme = resolvedTheme.value
  document.documentElement.style.setProperty('--accent', activeSchedule.value.accentColor || '#4F46E5')
  const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  themeMeta?.setAttribute('content', resolvedTheme.value === 'dark' ? '#0d1422' : '#F5F7FB')
}

watch([appData, activeSchedule, resolvedTheme], applyDocumentPreferences, { deep: true })

onMounted(async () => {
  await store.initialize()
  applyDocumentPreferences()
  media.addEventListener('change', applyDocumentPreferences)
})

onBeforeUnmount(() => media.removeEventListener('change', applyDocumentPreferences))
</script>

<template>
  <AppShell v-if="isReady" />
  <div v-else class="loading-screen" role="status">
    <span class="loading-screen__mark" aria-hidden="true"></span>
    <strong>{{ $t('app.loading') }}</strong>
  </div>
</template>
