<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { ShiftType } from '../types/domain'
import { formatShiftTime } from '../domain/shiftEngine'
import { localizedText } from '../utils/localization'

const props = defineProps<{
  shifts: ShiftType[]
  locale: string
  useIndividualColors: boolean
  accentColor: string
}>()

const { t } = useI18n()

function swatchColor(shift: ShiftType): string {
  if (props.useIndividualColors) return shift.color
  return shift.isRest ? 'var(--rest-color)' : props.accentColor
}
</script>

<template>
  <section class="legend-card" aria-labelledby="legend-title">
    <h2 id="legend-title" class="section-eyebrow">{{ t('calendar.legend') }}</h2>
    <div class="legend-list">
      <div v-for="shift in props.shifts" :key="shift.id" class="legend-item">
        <span class="legend-item__swatch" :style="{ backgroundColor: swatchColor(shift) }" aria-hidden="true"></span>
        <span class="legend-item__name">{{ localizedText(shift.abbreviations, locale) }} {{ localizedText(shift.names, locale) }}</span>
        <span v-if="formatShiftTime(shift)" class="legend-item__time">{{ formatShiftTime(shift) }}</span>
      </div>
    </div>
  </section>
</template>
