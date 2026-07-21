<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { getShiftLabel } from '@/i18n/shiftText'
import { useScheduleStore } from '@/stores/schedule'

const store = useScheduleStore()
const { t } = useI18n()

const restDays = computed(() => store.config.cycle.length - store.workDaysInCycle)

function shiftLabel(shiftId: string): string {
  const shift = store.config.shifts.find((candidate) => candidate.id === shiftId)
  return shift ? getShiftLabel(shift, t) : shiftId
}

function shiftColor(shiftId: string): string {
  return store.config.shifts.find((candidate) => candidate.id === shiftId)?.color ?? '#64748B'
}
</script>

<template>
  <div class="cycle-editor">
    <div class="cycle-summary" aria-live="polite">
      <span>{{ t('cycleEditor.total', { count: store.config.cycle.length }) }}</span>
      <span>{{ t('cycleEditor.work', { count: store.workDaysInCycle }) }}</span>
      <span>{{ t('cycleEditor.rest', { count: restDays }) }}</span>
    </div>

    <ol class="cycle-list">
      <li v-for="(shiftId, index) in store.config.cycle" :key="`${index}-${shiftId}`" class="cycle-row">
        <span class="cycle-row__number">{{ index + 1 }}</span>
        <span class="cycle-row__swatch" :style="{ backgroundColor: shiftColor(shiftId) }" />
        <label class="sr-only" :for="`cycle-day-${index}`">
          {{ t('cycleEditor.selectShift', { number: index + 1 }) }}
        </label>
        <select :id="`cycle-day-${index}`" v-model="store.config.cycle[index]" class="cycle-row__select">
          <option v-for="shift in store.config.shifts" :key="shift.id" :value="shift.id">
            {{ shiftLabel(shift.id) }}
          </option>
        </select>

        <div class="cycle-row__actions">
          <button
            class="icon-button icon-button--small icon-button--subtle"
            type="button"
            :disabled="index === 0"
            :aria-label="t('cycleEditor.moveBefore', { number: index + 1 })"
            @click="store.moveCycleDay(index, -1)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 15 6-6 6 6" /></svg>
          </button>
          <button
            class="icon-button icon-button--small icon-button--subtle"
            type="button"
            :disabled="index === store.config.cycle.length - 1"
            :aria-label="t('cycleEditor.moveAfter', { number: index + 1 })"
            @click="store.moveCycleDay(index, 1)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </button>
          <button
            class="icon-button icon-button--small icon-button--danger"
            type="button"
            :disabled="store.config.cycle.length <= 1"
            :aria-label="t('cycleEditor.remove', { number: index + 1 })"
            @click="store.removeCycleDay(index)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg>
          </button>
        </div>
      </li>
    </ol>

    <button class="button button--secondary button--full" type="button" @click="store.addCycleDay()">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
      {{ t('cycleEditor.addDay') }}
    </button>
  </div>
</template>
