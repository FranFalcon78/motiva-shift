<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { formatShiftTime, resolveDay } from '../domain/shiftEngine'
import { useAppStore } from '../stores/app'
import { addCalendarDays, formatLongDate, toDateKey } from '../utils/date'
import { localizedText } from '../utils/localization'

const store = useAppStore()
const { activeSchedule, appData } = storeToRefs(store)
const { t, locale } = useI18n()

const today = new Date()
const todayKey = toDateKey(today)

const todayResolved = computed(() => resolveDay(activeSchedule.value, todayKey))

const shiftAbbr = computed(() => {
  if (!todayResolved.value.shift) return ''
  return localizedText(todayResolved.value.shift.abbreviations, locale.value,
    localizedText(todayResolved.value.shift.names, locale.value).slice(0, 2))
})

const shiftName = computed(() => {
  if (!todayResolved.value.shift) return ''
  return localizedText(todayResolved.value.shift.names, locale.value)
})

const shiftTime = computed(() => {
  if (!todayResolved.value.shift) return ''
  return formatShiftTime(todayResolved.value.shift)
})

const nextWork = computed(() => {
  for (let offset = 1; offset <= 400; offset += 1) {
    const date = addCalendarDays(today, offset)
    const dateKey = toDateKey(date)
    const resolved = resolveDay(activeSchedule.value, dateKey)
    if (resolved.shift && !resolved.shift.isRest) {
      return { dateKey, resolved, offset }
    }
  }
  return null
})

const upcomingDays = computed(() => {
  const days: Array<{ dateKey: string; label: string; abbr: string; isRest: boolean; isHoliday: boolean; color: string }> = []
  for (let offset = 1; offset <= 7; offset += 1) {
    const date = addCalendarDays(today, offset)
    const dateKey = toDateKey(date)
    const resolved = resolveDay(activeSchedule.value, dateKey)
    if (!resolved.shift) continue
    days.push({
      dateKey,
      label: new Intl.DateTimeFormat(locale.value, { weekday: 'short', day: 'numeric' }).format(date),
      abbr: localizedText(resolved.shift.abbreviations, locale.value,
        localizedText(resolved.shift.names, locale.value).slice(0, 2)),
      isRest: resolved.shift.isRest,
      isHoliday: resolved.isHoliday,
      color: resolved.shift.color,
    })
  }
  return days
})

function resolveShiftColor(): string {
  if (!todayResolved.value.shift) return 'var(--text-faint)'
  if (appData.value.preferences.useIndividualColors) return todayResolved.value.shift.color
  return todayResolved.value.shift.isRest ? 'var(--rest-color)' : 'var(--accent)'
}

function upcomingColor(isRest: boolean): string {
  if (appData.value.preferences.useIndividualColors) return ''
  return isRest ? 'var(--rest-color)' : 'var(--accent)'
}
</script>

<template>
  <div class="page page--home">
    <section class="hero-card" :style="{ '--hero-color': resolveShiftColor() }">
      <span class="hero-card__eyebrow">{{ t('home.todayShift') }}</span>

      <div v-if="todayResolved.shift" class="hero-card__main">
        <span class="hero-card__abbr">{{ shiftAbbr }}</span>
        <div class="hero-card__info">
          <span class="hero-card__name">{{ shiftName }}</span>
          <span v-if="shiftTime" class="hero-card__time">{{ shiftTime }}</span>
        </div>
      </div>

      <div v-else class="hero-card__empty">
        <span class="hero-card__abbr hero-card__abbr--muted">—</span>
        <span class="hero-card__name">{{ t('home.noShift') }}</span>
      </div>

      <span class="hero-card__date">{{ formatLongDate(todayKey, locale) }}</span>

      <div v-if="todayResolved.isHoliday || todayResolved.isOverridden" class="hero-card__badges">
        <span v-if="todayResolved.isHoliday" class="badge badge--holiday">{{ t('home.holiday') }}</span>
        <span v-if="todayResolved.isOverridden" class="badge badge--modified">{{ t('home.modified') }}</span>
      </div>

      <p v-if="todayResolved.note" class="hero-card__note">
        <strong>{{ t('home.note') }}:</strong> {{ todayResolved.note }}
      </p>
    </section>

    <section class="next-card">
      <span class="section-eyebrow">{{ t('home.nextChange') }}</span>
      <template v-if="nextWork">
        <div class="next-card__row">
          <span class="next-card__abbr" :style="{ color: appData.preferences.useIndividualColors ? nextWork.resolved.shift!.color : 'var(--accent)' }">
            {{ localizedText(nextWork.resolved.shift!.abbreviations, locale,
              localizedText(nextWork.resolved.shift!.names, locale).slice(0, 2)) }}
          </span>
          <div class="next-card__info">
            <strong>{{ localizedText(nextWork.resolved.shift!.names, locale) }}</strong>
            <span>
              {{ formatLongDate(nextWork.dateKey, locale) }}
              <template v-if="formatShiftTime(nextWork.resolved.shift)"> · {{ formatShiftTime(nextWork.resolved.shift) }}</template>
            </span>
          </div>
        </div>
      </template>
      <span v-else class="next-card__empty">{{ t('home.noNext') }}</span>
    </section>

    <section v-if="upcomingDays.length" class="upcoming-section">
      <span class="section-eyebrow">{{ t('home.upcoming') }}</span>
      <div class="upcoming-list">
        <div
          v-for="day in upcomingDays"
          :key="day.dateKey"
          class="upcoming-item"
          :style="{ '--item-color': upcomingColor(day.isRest) || day.color }"
        >
          <span class="upcoming-item__abbr">{{ day.abbr }}</span>
          <span class="upcoming-item__label">{{ day.label }}</span>
          <span v-if="day.isHoliday" class="upcoming-item__holiday" aria-hidden="true">★</span>
        </div>
      </div>
    </section>
  </div>
</template>
