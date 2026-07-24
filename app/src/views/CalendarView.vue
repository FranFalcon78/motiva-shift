<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import CalendarGrid from '../components/CalendarGrid.vue'
import DayEditorSheet from '../components/DayEditorSheet.vue'
import ShiftLegend from '../components/ShiftLegend.vue'
import { useAppStore } from '../stores/app'
import { formatMonthYear, toDateKey } from '../utils/date'

const store = useAppStore()
const { activeSchedule, appData } = storeToRefs(store)
const { t, locale } = useI18n()

const today = new Date()
const visibleMonth = ref(new Date(today.getFullYear(), today.getMonth(), 1, 12))
const selectedDate = ref<string | null>(null)

const monthTitle = computed(() => formatMonthYear(visibleMonth.value, locale.value))

function changeMonth(amount: number): void {
  visibleMonth.value = new Date(
    visibleMonth.value.getFullYear(),
    visibleMonth.value.getMonth() + amount,
    1,
    12,
  )
}

function goToday(): void {
  visibleMonth.value = new Date(today.getFullYear(), today.getMonth(), 1, 12)
  selectedDate.value = toDateKey(today)
}
</script>

<template>
  <div class="page page--calendar">
    <section class="calendar-card" aria-labelledby="month-heading">
      <header class="calendar-toolbar">
        <div>
          <p class="section-eyebrow">{{ activeSchedule.title }}</p>
          <h1 id="month-heading">{{ monthTitle }}</h1>
        </div>
        <div class="calendar-toolbar__actions">
          <button type="button" class="icon-button" :aria-label="t('calendar.previousMonth')" @click="changeMonth(-1)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
          </button>
          <button type="button" class="button button--small button--ghost" @click="goToday">
            {{ t('calendar.today') }}
          </button>
          <button type="button" class="icon-button" :aria-label="t('calendar.nextMonth')" @click="changeMonth(1)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
          </button>
        </div>
      </header>

      <div v-if="activeSchedule.cycle.length === 0" class="empty-state">
        <strong>{{ t('calendar.noCycle') }}</strong>
      </div>
      <CalendarGrid
        v-else
        :profile="activeSchedule"
        :month="visibleMonth"
        :locale="locale"
        :week-starts-on="appData.preferences.weekStartsOn"
        :show-times="appData.preferences.showTimes"
        :density="appData.preferences.calendarDensity"
        :selected-date="selectedDate ?? undefined"
        :use-individual-colors="appData.preferences.useIndividualColors"
        :accent-color="activeSchedule.accentColor"
        @select="selectedDate = $event"
      />
    </section>

    <ShiftLegend :shifts="activeSchedule.shifts" :locale="locale" :use-individual-colors="appData.preferences.useIndividualColors" :accent-color="activeSchedule.accentColor" />

    <DayEditorSheet
      v-if="selectedDate"
      :date="selectedDate"
      :profile="activeSchedule"
      :locale="locale"
      @close="selectedDate = null"
    />
  </div>
</template>
