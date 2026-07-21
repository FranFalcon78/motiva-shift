<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatLongDate } from '@/domain/dateUtils'
import { resolveDay } from '@/domain/shiftEngine'
import type { AppConfig, DayOverride } from '@/domain/types'
import { getShiftLabel, getShiftTime } from '@/i18n/shiftText'

const props = defineProps<{
  open: boolean
  date: string | null
  config: AppConfig
  override: DayOverride | null
  localeTag: string
}>()

const emit = defineEmits<{
  close: []
  save: [payload: { date: string; shiftId: string | null; isHoliday: boolean; note: string }]
  restore: [date: string]
}>()

const { t } = useI18n()
const closeButton = ref<HTMLButtonElement | null>(null)
const selectedShiftId = ref('')
const isHoliday = ref(false)
const note = ref('')

const scheduledDay = computed(() =>
  props.date ? resolveDay(props.date, props.config, null) : null,
)

function initialiseDraft(): void {
  selectedShiftId.value = props.override?.shiftId ?? ''
  isHoliday.value = props.override?.isHoliday ?? false
  note.value = props.override?.note ?? ''
}

watch(
  () => [props.open, props.date, props.override] as const,
  async ([open]) => {
    initialiseDraft()
    if (open) {
      await nextTick()
      closeButton.value?.focus()
    }
  },
  { deep: true, immediate: true },
)

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && props.open) emit('close')
}

function save(): void {
  if (!props.date) return
  emit('save', {
    date: props.date,
    shiftId: selectedShiftId.value || null,
    isHoliday: isHoliday.value,
    note: note.value,
  })
}

function restore(): void {
  if (props.date) emit('restore', props.date)
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open && date && scheduledDay" class="modal-backdrop" @click.self="emit('close')">
        <section
          class="dialog-card day-editor-dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="day-editor-title"
        >
          <header class="dialog-header">
            <div>
              <p class="eyebrow">{{ t('dayEditor.title') }}</p>
              <h2 id="day-editor-title">{{ formatLongDate(date, localeTag) }}</h2>
            </div>
            <button
              ref="closeButton"
              class="icon-button icon-button--subtle"
              type="button"
              :aria-label="t('common.close')"
              @click="emit('close')"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </header>

          <div class="dialog-body">
            <div class="calculated-shift" :style="{ '--shift-color': scheduledDay.scheduledShift.color }">
              <span class="calculated-shift__swatch" aria-hidden="true" />
              <div>
                <span class="field-label">{{ t('dayEditor.calculatedShift') }}</span>
                <strong>{{ getShiftLabel(scheduledDay.scheduledShift, t) }}</strong>
                <small v-if="getShiftTime(scheduledDay.scheduledShift)">
                  {{ getShiftTime(scheduledDay.scheduledShift) }}
                </small>
              </div>
            </div>

            <label class="form-field">
              <span class="field-label">{{ t('dayEditor.replacementShift') }}</span>
              <select v-model="selectedShiftId">
                <option value="">{{ t('dayEditor.useCalculated') }}</option>
                <option v-for="shift in config.shifts" :key="shift.id" :value="shift.id">
                  {{ getShiftLabel(shift, t) }}
                  {{ getShiftTime(shift) ? ` · ${getShiftTime(shift)}` : '' }}
                </option>
              </select>
            </label>

            <label class="checkbox-field">
              <input v-model="isHoliday" type="checkbox" />
              <span>{{ t('dayEditor.holiday') }}</span>
            </label>

            <label class="form-field">
              <span class="field-label">{{ t('dayEditor.note') }}</span>
              <textarea
                v-model="note"
                rows="3"
                maxlength="280"
                :placeholder="t('dayEditor.notePlaceholder')"
              />
            </label>
          </div>

          <footer class="dialog-actions">
            <button
              v-if="override"
              class="button button--ghost button--danger"
              type="button"
              @click="restore"
            >
              {{ t('dayEditor.restore') }}
            </button>
            <span class="dialog-actions__spacer" />
            <button class="button button--ghost" type="button" @click="emit('close')">
              {{ t('dayEditor.cancel') }}
            </button>
            <button class="button button--primary" type="button" @click="save">
              {{ t('dayEditor.save') }}
            </button>
          </footer>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>
