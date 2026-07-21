<script setup lang="ts">
import { computed, type CSSProperties } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatLongDate, getDayNumber } from '@/domain/dateUtils'
import type { ResolvedDay } from '@/domain/types'
import { getShiftLabel, getShiftShortLabel, getShiftTime } from '@/i18n/shiftText'

const props = defineProps<{
  day: ResolvedDay
  isCurrentMonth: boolean
  isToday: boolean
  localeTag: string
}>()

const emit = defineEmits<{
  select: [date: string]
}>()

const { t } = useI18n()

const style = computed(
  () => ({ '--shift-color': props.day.effectiveShift.color }) as CSSProperties,
)
const shiftLabel = computed(() => getShiftLabel(props.day.effectiveShift, t))
const shortLabel = computed(() => getShiftShortLabel(props.day.effectiveShift, t))
const timeLabel = computed(() => getShiftTime(props.day.effectiveShift))
const ariaLabel = computed(() => {
  const date = formatLongDate(props.day.date, props.localeTag)
  const parts = [
    t('calendar.openDay', { date }),
    shiftLabel.value,
    timeLabel.value,
    props.day.isHoliday ? t('calendar.holiday') : '',
    props.day.isOverridden ? t('calendar.modified') : '',
    props.day.note,
  ]
  return parts.filter(Boolean).join('. ')
})
</script>

<template>
  <button
    class="day-cell"
    :class="{
      'day-cell--outside': !isCurrentMonth,
      'day-cell--today': isToday,
      'day-cell--holiday': day.isHoliday,
      'day-cell--overridden': day.isOverridden,
    }"
    :style="style"
    type="button"
    :aria-label="ariaLabel"
    @click="emit('select', day.date)"
  >
    <span class="day-cell__topline">
      <span class="day-cell__number">{{ getDayNumber(day.date) }}</span>
      <span class="day-cell__markers" aria-hidden="true">
        <span v-if="day.isHoliday" class="day-cell__holiday">★</span>
        <span v-if="day.isOverridden" class="day-cell__override">•</span>
      </span>
    </span>
    <span class="day-cell__shift">{{ shortLabel }}</span>
    <span v-if="timeLabel" class="day-cell__time">{{ timeLabel }}</span>
  </button>
</template>
