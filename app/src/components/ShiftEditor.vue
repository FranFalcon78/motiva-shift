<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { ShiftDefinition } from '@/domain/types'
import { getShiftLabel } from '@/i18n/shiftText'
import { useScheduleStore } from '@/stores/schedule'

const store = useScheduleStore()
const { t } = useI18n()

function isUsed(shiftId: string): boolean {
  return store.config.cycle.includes(shiftId)
}

function toggleWork(shift: ShiftDefinition): void {
  if (shift.isWork && (!shift.startTime || !shift.endTime)) {
    shift.startTime = '08:00'
    shift.endTime = '16:00'
  }
  if (!shift.isWork) {
    shift.startTime = ''
    shift.endTime = ''
  }
}

function addShift(): void {
  store.addShift(t('shiftEditor.newName'), t('shiftEditor.newShort'))
}
</script>

<template>
  <div class="shift-editor">
    <article v-for="shift in store.config.shifts" :key="shift.id" class="shift-edit-card">
      <header class="shift-edit-card__header">
        <span class="shift-edit-card__swatch" :style="{ backgroundColor: shift.color }" />
        <strong>{{ getShiftLabel(shift, t) }}</strong>
        <button
          class="icon-button icon-button--small icon-button--danger"
          type="button"
          :disabled="isUsed(shift.id) || store.config.shifts.length <= 1"
          :title="isUsed(shift.id) ? t('shiftEditor.cannotDelete') : t('shiftEditor.delete', { name: getShiftLabel(shift, t) })"
          :aria-label="t('shiftEditor.delete', { name: getShiftLabel(shift, t) })"
          @click="store.removeShift(shift.id)"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5" />
          </svg>
        </button>
      </header>

      <div class="form-grid form-grid--shift">
        <label class="form-field form-field--wide">
          <span class="field-label">{{ t('shiftEditor.name') }}</span>
          <input
            v-model="shift.customLabel"
            type="text"
            maxlength="30"
            :placeholder="t(shift.labelKey)"
          />
          <small>{{ t('shiftEditor.defaultHint', { value: t(shift.labelKey) }) }}</small>
        </label>

        <label class="form-field">
          <span class="field-label">{{ t('shiftEditor.shortName') }}</span>
          <input
            v-model="shift.customShortLabel"
            type="text"
            maxlength="4"
            :placeholder="t(shift.shortLabelKey)"
          />
        </label>

        <label class="form-field form-field--color">
          <span class="field-label">{{ t('shiftEditor.color') }}</span>
          <input v-model="shift.color" type="color" />
        </label>

        <label class="form-field">
          <span class="field-label">{{ t('shiftEditor.start') }}</span>
          <input v-model="shift.startTime" type="time" :disabled="!shift.isWork" />
        </label>

        <label class="form-field">
          <span class="field-label">{{ t('shiftEditor.end') }}</span>
          <input v-model="shift.endTime" type="time" :disabled="!shift.isWork" />
        </label>

        <label class="checkbox-field checkbox-field--compact form-field--wide">
          <input v-model="shift.isWork" type="checkbox" @change="toggleWork(shift)" />
          <span>{{ t('shiftEditor.countsAsWork') }}</span>
        </label>
      </div>
    </article>

    <button class="button button--secondary button--full" type="button" @click="addShift">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 5v14M5 12h14" />
      </svg>
      {{ t('shiftEditor.add') }}
    </button>
  </div>
</template>
