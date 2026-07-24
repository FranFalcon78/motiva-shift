<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { resolveDay, formatShiftTime } from '../domain/shiftEngine'
import type { ScheduleProfile, WeekStart } from '../types/domain'
import { buildMonthGrid, formatLongDate, getWeekdayLabels, toDateKey } from '../utils/date'
import { localizedText } from '../utils/localization'

const props = defineProps<{
  profile: ScheduleProfile
  month: Date
  locale: string
  weekStartsOn: WeekStart
  showTimes: boolean
  density: 'comfortable' | 'compact'
  selectedDate?: string
  useIndividualColors: boolean
  accentColor: string
}>()

const emit = defineEmits<{
  select: [dateKey: string]
}>()

const { t } = useI18n()
const todayKey = toDateKey(new Date())

const weekdays = computed(() => getWeekdayLabels(props.locale, props.weekStartsOn))
const days = computed(() =>
  buildMonthGrid(props.month, props.weekStartsOn).map((cell) => ({
    ...cell,
    resolved: resolveDay(props.profile, cell.dateKey),
  })),
)

function shiftColor(shift: { color: string; isRest: boolean } | null): string {
  if (!shift) return 'transparent'
  if (props.useIndividualColors) return shift.color
  return shift.isRest ? 'var(--rest-color)' : props.accentColor
}

function cellLabel(dateKey: string): string {
  const day = resolveDay(props.profile, dateKey)
  const pieces = [formatLongDate(dateKey, props.locale)]
  if (day.shift) pieces.push(localizedText(day.shift.names, props.locale))
  if (day.isHoliday) pieces.push(day.holidayName || t('calendar.holiday'))
  if (day.note) pieces.push(day.note)
  return pieces.join('. ')
}
</script>

<template>
  <div class="calendar-wrap" :class="[`calendar-wrap--${density}`, { 'calendar-wrap--show-times': showTimes }]">
    <div class="weekday-row" role="row">
      <div v-for="weekday in weekdays" :key="weekday" class="weekday" role="columnheader">
        {{ weekday }}
      </div>
    </div>

    <div class="calendar-grid" role="grid">
      <button
        v-for="day in days"
        :key="day.dateKey"
        type="button"
        class="calendar-day"
        :class="{
          'calendar-day--outside': !day.isCurrentMonth,
          'calendar-day--today': day.dateKey === todayKey,
          'calendar-day--selected': day.dateKey === selectedDate,
          'calendar-day--rest': day.resolved.shift?.isRest,
          'calendar-day--overridden': day.resolved.isOverridden,
          'calendar-day--holiday': day.resolved.isHoliday,
        }"
        :style="{ '--shift-color': shiftColor(day.resolved.shift) }"
        :aria-label="cellLabel(day.dateKey)"
        :aria-pressed="day.dateKey === selectedDate"
        role="gridcell"
        @click="emit('select', day.dateKey)"
      >
        <span class="calendar-day__topline">
          <span class="calendar-day__number">{{ day.date.getDate() }}</span>
        </span>

        <span v-if="day.resolved.shift" class="calendar-day__shift">
          <span class="calendar-day__code">
            {{ localizedText(day.resolved.shift.abbreviations, locale, localizedText(day.resolved.shift.names, locale).slice(0, 2)) }}
          </span>
          <span v-if="showTimes && formatShiftTime(day.resolved.shift)" class="calendar-day__time">{{ formatShiftTime(day.resolved.shift) }}</span>
        </span>

        <span v-if="day.resolved.note" class="calendar-day__note" :title="day.resolved.note" aria-hidden="true">★</span>
      </button>
    </div>
  </div>
</template>
