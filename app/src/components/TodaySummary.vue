<script setup lang="ts">
import { computed, type CSSProperties } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatLongDate } from '@/domain/dateUtils'
import type { ResolvedDay } from '@/domain/types'
import { getShiftLabel, getShiftTime } from '@/i18n/shiftText'

const props = defineProps<{
  day: ResolvedDay
  nextDay: ResolvedDay | null
  localeTag: string
}>()

const { t } = useI18n()

const dayLabel = computed(() => getShiftLabel(props.day.effectiveShift, t))
const nextLabel = computed(() =>
  props.nextDay ? getShiftLabel(props.nextDay.effectiveShift, t) : '',
)
const dayStyle = computed(
  () => ({ '--shift-color': props.day.effectiveShift.color }) as CSSProperties,
)
const nextStyle = computed(
  () =>
    ({ '--shift-color': props.nextDay?.effectiveShift.color ?? '#64748B' }) as CSSProperties,
)
</script>

<template>
  <section class="today-summary" aria-labelledby="today-heading">
    <article class="today-card today-card--primary" :style="dayStyle">
      <div class="today-card__content">
        <p class="eyebrow">{{ t('today.eyebrow') }}</p>
        <h1 id="today-heading" class="today-card__shift">{{ dayLabel }}</h1>
        <p class="today-card__date">{{ formatLongDate(day.date, localeTag) }}</p>
        <p v-if="getShiftTime(day.effectiveShift)" class="today-card__time">
          {{ getShiftTime(day.effectiveShift) }}
        </p>

        <div v-if="day.isHoliday || day.isOverridden" class="status-chips">
          <span v-if="day.isHoliday" class="status-chip">★ {{ t('today.holiday') }}</span>
          <span v-if="day.isOverridden" class="status-chip">↺ {{ t('today.modified') }}</span>
        </div>

        <p v-if="day.note" class="today-card__note">
          <strong>{{ t('today.note') }}:</strong> {{ day.note }}
        </p>
      </div>
      <span class="today-card__accent" aria-hidden="true" />
    </article>

    <article class="today-card today-card--next" :style="nextStyle">
      <div class="today-card__content">
        <p class="eyebrow">{{ t('today.nextChange') }}</p>
        <template v-if="nextDay">
          <h2 class="today-card__next-shift">{{ nextLabel }}</h2>
          <p class="today-card__date">{{ formatLongDate(nextDay.date, localeTag) }}</p>
          <p v-if="getShiftTime(nextDay.effectiveShift)" class="today-card__time">
            {{ getShiftTime(nextDay.effectiveShift) }}
          </p>
        </template>
        <p v-else class="muted-text">{{ t('today.noNextChange') }}</p>
      </div>
      <span class="today-card__accent" aria-hidden="true" />
    </article>
  </section>
</template>
