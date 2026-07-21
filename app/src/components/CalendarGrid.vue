<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  formatMonth,
  getMonthGrid,
  getWeekdayLabels,
  isDateInMonth,
} from '@/domain/dateUtils'
import { resolveDay } from '@/domain/shiftEngine'
import type { AppConfig, DayOverride } from '@/domain/types'
import { getShiftLabel, getShiftShortLabel } from '@/i18n/shiftText'
import DayCell from './DayCell.vue'

const props = defineProps<{
  year: number
  monthIndex: number
  config: AppConfig
  overridesByDate: Record<string, DayOverride>
  todayIso: string
  localeTag: string
}>()

const emit = defineEmits<{
  previousMonth: []
  nextMonth: []
  goToday: []
  selectDate: [date: string]
}>()

const { t } = useI18n()

const monthLabel = computed(() => formatMonth(props.year, props.monthIndex, props.localeTag))
const weekdays = computed(() => getWeekdayLabels(props.localeTag, props.config.weekStartsOn))
const days = computed(() =>
  getMonthGrid(props.year, props.monthIndex, props.config.weekStartsOn).map((date) => ({
    resolved: resolveDay(date, props.config, props.overridesByDate[date] ?? null),
    isCurrentMonth: isDateInMonth(date, props.year, props.monthIndex),
  })),
)
</script>

<template>
  <section class="calendar-card" aria-labelledby="calendar-month-heading">
    <header class="calendar-toolbar">
      <button
        class="icon-button icon-button--subtle"
        type="button"
        :aria-label="t('calendar.previousMonth')"
        :title="t('calendar.previousMonth')"
        @click="emit('previousMonth')"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>

      <div class="calendar-toolbar__title">
        <h2 id="calendar-month-heading">{{ monthLabel }}</h2>
        <button class="text-button" type="button" @click="emit('goToday')">
          {{ t('calendar.goToday') }}
        </button>
      </div>

      <button
        class="icon-button icon-button--subtle"
        type="button"
        :aria-label="t('calendar.nextMonth')"
        :title="t('calendar.nextMonth')"
        @click="emit('nextMonth')"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </header>

    <div class="weekday-row" aria-hidden="true">
      <span v-for="weekday in weekdays" :key="weekday">{{ weekday }}</span>
    </div>

    <div class="calendar-grid">
      <DayCell
        v-for="item in days"
        :key="item.resolved.date"
        :day="item.resolved"
        :is-current-month="item.isCurrentMonth"
        :is-today="item.resolved.date === todayIso"
        :locale-tag="localeTag"
        @select="emit('selectDate', $event)"
      />
    </div>

    <footer class="shift-legend" :aria-label="t('calendar.legend')">
      <div v-for="shift in config.shifts" :key="shift.id" class="shift-legend__item">
        <span class="shift-legend__swatch" :style="{ backgroundColor: shift.color }" />
        <span class="shift-legend__short">{{ getShiftShortLabel(shift, t) }}</span>
        <span class="shift-legend__name">{{ getShiftLabel(shift, t) }}</span>
      </div>
    </footer>
  </section>
</template>
