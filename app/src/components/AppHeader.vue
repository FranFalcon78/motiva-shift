<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { SupportedLocale, ThemeMode } from '@/domain/types'

const props = defineProps<{
  title: string
  locale: SupportedLocale
  theme: ThemeMode
}>()

const emit = defineEmits<{
  openSettings: []
  toggleLanguage: []
  cycleTheme: []
}>()

const { t } = useI18n()
const iconUrl = `${import.meta.env.BASE_URL}icon.svg`

const localeLabel = computed(() => props.locale.toUpperCase())
const themeIcon = computed(() => {
  if (props.theme === 'light') return 'sun'
  if (props.theme === 'dark') return 'moon'
  return 'system'
})
</script>

<template>
  <header class="app-header">
    <div class="app-header__inner">
      <div class="brand" aria-label="Motiva Shift">
        <img class="brand__icon" :src="iconUrl" alt="" width="44" height="44" />
        <div class="brand__text">
          <strong class="brand__title">{{ title }}</strong>
          <span class="brand__tagline">{{ t('app.tagline') }}</span>
        </div>
      </div>

      <nav class="header-actions" :aria-label="t('header.controls')">
        <button
          class="icon-button language-button"
          type="button"
          :aria-label="t('header.toggleLanguage')"
          :title="t('header.toggleLanguage')"
          @click="emit('toggleLanguage')"
        >
          {{ localeLabel }}
        </button>

        <button
          class="icon-button"
          type="button"
          :aria-label="t('header.toggleTheme')"
          :title="t('header.toggleTheme')"
          @click="emit('cycleTheme')"
        >
          <svg v-if="themeIcon === 'sun'" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
          </svg>
          <svg v-else-if="themeIcon === 'moon'" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.4 14.7A8.5 8.5 0 0 1 9.3 3.6 8.5 8.5 0 1 0 20.4 14.7Z" />
          </svg>
          <svg v-else viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="4" width="18" height="13" rx="2" />
            <path d="M8 21h8M12 17v4" />
          </svg>
        </button>

        <button
          class="icon-button"
          type="button"
          :aria-label="t('header.settings')"
          :title="t('header.settings')"
          @click="emit('openSettings')"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.55V21h-4v-.08A1.7 1.7 0 0 0 8.97 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15.03 1.7 1.7 0 0 0 3.08 14H3v-4h.08A1.7 1.7 0 0 0 4.6 8.97a1.7 1.7 0 0 0-.34-1.88L4.2 7.03 7.03 4.2l.06.06a1.7 1.7 0 0 0 1.88.34A1.7 1.7 0 0 0 10 3.08V3h4v.08a1.7 1.7 0 0 0 1.03 1.52 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06a1.7 1.7 0 0 0-.34 1.88A1.7 1.7 0 0 0 20.92 10H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z" />
          </svg>
        </button>
      </nav>
    </div>
  </header>
</template>
