<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import AppHeader from '@/components/AppHeader.vue'
import CalendarGrid from '@/components/CalendarGrid.vue'
import DayEditorDialog from '@/components/DayEditorDialog.vue'
import SettingsDrawer from '@/components/SettingsDrawer.vue'
import TodaySummary from '@/components/TodaySummary.vue'
import { getIsoDateParts, getTodayIso } from '@/domain/dateUtils'
import type { ThemeMode } from '@/domain/types'
import { i18n, localeTags } from '@/i18n'
import { useScheduleStore } from '@/stores/schedule'

const store = useScheduleStore()
const iconUrl = `${import.meta.env.BASE_URL}icon.svg`
const { t } = useI18n()
const todayIso = getTodayIso()
const todayParts = getIsoDateParts(todayIso)
const currentYear = ref(todayParts.year)
const currentMonthIndex = ref(todayParts.month - 1)
const selectedDate = ref<string | null>(null)
const settingsOpen = ref(false)
const toastMessage = ref('')
const toastIsError = ref(false)
let toastTimer: ReturnType<typeof setTimeout> | null = null

const localeTag = computed(() => localeTags[store.config.locale])
const todayDay = computed(() => (store.isReady ? store.resolveDate(todayIso) : null))
const nextDay = computed(() => (store.isReady ? store.nextShiftChange(todayIso) : null))
const selectedOverride = computed(() =>
  selectedDate.value ? store.getOverride(selectedDate.value) : null,
)

const darkModeMedia = window.matchMedia('(prefers-color-scheme: dark)')

function applyTheme(theme: ThemeMode): void {
  const resolved = theme === 'system' ? (darkModeMedia.matches ? 'dark' : 'light') : theme
  document.documentElement.dataset.theme = resolved
  document.documentElement.style.colorScheme = resolved
  const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  themeMeta?.setAttribute('content', resolved === 'dark' ? '#10141f' : '#f5f7fb')
}

function handleSystemThemeChange(): void {
  if (store.config.theme === 'system') applyTheme('system')
}

watch(
  () => store.config.locale,
  (locale) => {
    i18n.global.locale.value = locale
    document.documentElement.lang = locale
    document.documentElement.dir = 'ltr'
  },
  { immediate: true },
)

watch(
  () => store.config.theme,
  (theme) => applyTheme(theme),
  { immediate: true },
)

watch(
  () => store.config.title,
  (title) => {
    document.title = title.trim() || 'Motiva Shift'
  },
  { immediate: true },
)

function changeMonth(delta: number): void {
  const next = new Date(Date.UTC(currentYear.value, currentMonthIndex.value + delta, 1))
  currentYear.value = next.getUTCFullYear()
  currentMonthIndex.value = next.getUTCMonth()
}

function goToToday(): void {
  currentYear.value = todayParts.year
  currentMonthIndex.value = todayParts.month - 1
}

function toggleLanguage(): void {
  store.config.locale = store.config.locale === 'es' ? 'en' : 'es'
}

function cycleTheme(): void {
  const order: ThemeMode[] = ['system', 'light', 'dark']
  const currentIndex = order.indexOf(store.config.theme)
  store.config.theme = order[(currentIndex + 1) % order.length] ?? 'system'
}

function notify(message: string, isError = false): void {
  toastMessage.value = message
  toastIsError.value = isError
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 3600)
}

async function saveSelectedDay(payload: {
  date: string
  shiftId: string | null
  isHoliday: boolean
  note: string
}): Promise<void> {
  try {
    await store.setDayOverride(payload)
    selectedDate.value = null
    notify(t('dayEditor.saved'))
  } catch (error: unknown) {
    console.error('Day save failed', error)
    notify(t('app.persistenceError'), true)
  }
}

async function restoreSelectedDay(date: string): Promise<void> {
  try {
    await store.removeDayOverride(date)
    selectedDate.value = null
    notify(t('dayEditor.restored'))
  } catch (error: unknown) {
    console.error('Day restore failed', error)
    notify(t('app.persistenceError'), true)
  }
}

onMounted(async () => {
  darkModeMedia.addEventListener('change', handleSystemThemeChange)
  await store.initialize()
  applyTheme(store.config.theme)
})

onBeforeUnmount(() => {
  darkModeMedia.removeEventListener('change', handleSystemThemeChange)
  if (toastTimer) clearTimeout(toastTimer)
})
</script>

<template>
  <div class="app-shell">
    <AppHeader
      :title="store.config.title || 'Motiva Shift'"
      :locale="store.config.locale"
      :theme="store.config.theme"
      @open-settings="settingsOpen = true"
      @toggle-language="toggleLanguage"
      @cycle-theme="cycleTheme"
    />

    <main v-if="store.isReady && todayDay" class="main-content">
      <div v-if="store.persistenceError" class="error-banner" role="alert">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3 2.5 20h19L12 3Z" />
          <path d="M12 9v5M12 17h.01" />
        </svg>
        <span>{{ t('app.persistenceError') }}</span>
      </div>

      <TodaySummary :day="todayDay" :next-day="nextDay" :locale-tag="localeTag" />

      <CalendarGrid
        :year="currentYear"
        :month-index="currentMonthIndex"
        :config="store.config"
        :overrides-by-date="store.overridesByDate"
        :today-iso="todayIso"
        :locale-tag="localeTag"
        @previous-month="changeMonth(-1)"
        @next-month="changeMonth(1)"
        @go-today="goToToday"
        @select-date="selectedDate = $event"
      />

      <footer class="app-footer">
        <span>{{ t('app.offline') }}</span>
        <span aria-hidden="true">•</span>
        <span>v0.1.0</span>
      </footer>
    </main>

    <main v-else class="loading-screen" aria-live="polite">
      <img :src="iconUrl" alt="" width="72" height="72" />
      <span class="loading-spinner" aria-hidden="true" />
      <p>{{ t('app.loading') }}</p>
    </main>

    <SettingsDrawer
      :open="settingsOpen"
      @close="settingsOpen = false"
      @notify="notify"
    />

    <DayEditorDialog
      :open="selectedDate !== null"
      :date="selectedDate"
      :config="store.config"
      :override="selectedOverride"
      :locale-tag="localeTag"
      @close="selectedDate = null"
      @save="saveSelectedDay"
      @restore="restoreSelectedDay"
    />

    <Transition name="toast">
      <div
        v-if="toastMessage"
        class="toast-message"
        :class="{ 'toast-message--error': toastIsError }"
        role="status"
        aria-live="polite"
      >
        {{ toastMessage }}
      </div>
    </Transition>
  </div>
</template>
