<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { getCalculatedShift, resolveDay, formatShiftTime } from '../domain/shiftEngine'
import { useAppStore } from '../stores/app'
import type { ScheduleProfile } from '../types/domain'
import { formatLongDate } from '../utils/date'
import { localizedText } from '../utils/localization'

const CALCULATED = '__calculated__'

const props = defineProps<{
  date: string
  profile: ScheduleProfile
  locale: string
}>()

const emit = defineEmits<{
  close: []
}>()

const store = useAppStore()
const { t } = useI18n()
const selectedShift = ref(CALCULATED)
const isHoliday = ref(false)
const holidayName = ref('')
const note = ref('')
const sheetRef = ref<HTMLElement | null>(null)
const previousActiveElement = ref<HTMLElement | null>(null)

const calculated = computed(() => getCalculatedShift(props.profile, props.date))
const current = computed(() => resolveDay(props.profile, props.date))

function loadDraft(): void {
  const override = props.profile.overrides[props.date]
  selectedShift.value = override?.shiftTypeId ?? CALCULATED
  isHoliday.value = override?.isHoliday ?? false
  holidayName.value = override?.holidayName ?? ''
  note.value = override?.note ?? ''
}

watch(() => [props.date, props.profile.id], loadDraft, { immediate: true })

function save(): void {
  const shiftTypeId = selectedShift.value === CALCULATED ? undefined : selectedShift.value
  const cleanHolidayName = isHoliday.value ? holidayName.value.trim() : ''
  const cleanNote = note.value.trim()

  if (!shiftTypeId && !isHoliday.value && !cleanNote) {
    store.removeDayOverride(props.date)
  } else {
    store.setDayOverride(props.date, {
      date: props.date,
      shiftTypeId,
      isHoliday: isHoliday.value,
      holidayName: cleanHolidayName || undefined,
      note: cleanNote || undefined,
    })
  }
  emit('close')
}

function restore(): void {
  store.removeDayOverride(props.date)
  emit('close')
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') emit('close')
}

onMounted(async () => {
  previousActiveElement.value = document.activeElement as HTMLElement
  document.body.classList.add('sheet-open')
  window.addEventListener('keydown', onKeydown)
  await nextTick()
  sheetRef.value?.focus()
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.classList.remove('sheet-open')
  previousActiveElement.value?.focus()
})
</script>

<template>
  <Teleport to="#app-overlay-root">
    <div class="sheet-backdrop" @click.self="emit('close')">
      <section ref="sheetRef" class="day-sheet" role="dialog" aria-modal="true" :aria-label="t('dayEditor.title')" tabindex="-1">
        <header class="day-sheet__header">
          <div>
            <p class="section-eyebrow">{{ t('dayEditor.title') }}</p>
            <h2>{{ formatLongDate(date, locale) }}</h2>
          </div>
          <button type="button" class="icon-button" :aria-label="t('common.close')" @click="emit('close')">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </header>

        <div class="calculated-card">
          <span>{{ t('dayEditor.calculatedShift') }}</span>
          <strong v-if="calculated.shift">
            {{ localizedText(calculated.shift.names, locale) }}
            <small v-if="formatShiftTime(calculated.shift)">{{ formatShiftTime(calculated.shift) }}</small>
          </strong>
          <strong v-else>{{ t('calendar.noShift') }}</strong>
          <small v-if="calculated.cycleIndex !== null">
            {{ t('calendar.cycleDay', { day: calculated.cycleIndex + 1, total: profile.cycle.length }) }}
          </small>
        </div>

        <form class="form-stack" @submit.prevent="save">
          <label class="field">
            <span>{{ t('dayEditor.overrideShift') }}</span>
            <select v-model="selectedShift">
              <option :value="CALCULATED">{{ t('dayEditor.keepCalculated') }}</option>
              <option v-for="shift in profile.shifts" :key="shift.id" :value="shift.id">
                {{ localizedText(shift.names, locale) }}
                {{ formatShiftTime(shift) ? ` · ${formatShiftTime(shift)}` : '' }}
              </option>
            </select>
          </label>

          <label class="toggle-field">
            <input v-model="isHoliday" type="checkbox" />
            <span class="toggle" aria-hidden="true"></span>
            <span>{{ t('dayEditor.holiday') }}</span>
          </label>

          <label v-if="isHoliday" class="field">
            <span>{{ t('dayEditor.holidayName') }}</span>
            <input v-model="holidayName" type="text" :placeholder="t('dayEditor.holidayPlaceholder')" maxlength="80" />
          </label>

          <label class="field">
            <span>{{ t('dayEditor.note') }}</span>
            <textarea v-model="note" :placeholder="t('dayEditor.notePlaceholder')" rows="3" maxlength="300"></textarea>
          </label>

          <div class="day-sheet__actions">
            <button type="button" class="button button--ghost" :disabled="!current.override" @click="restore">
              {{ t('dayEditor.restore') }}
            </button>
            <button type="submit" class="button button--primary">{{ t('dayEditor.save') }}</button>
          </div>
        </form>
      </section>
    </div>
  </Teleport>
</template>
