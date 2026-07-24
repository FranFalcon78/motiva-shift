<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { formatShiftTime, resolveDay } from '../domain/shiftEngine'
import { useAppStore } from '../stores/app'
import { saveLocalePreference, getLocaleList } from '../i18n/index'
import { addCalendarDays, toDateKey } from '../utils/date'
import { localizedText } from '../utils/localization'

const store = useAppStore()
const { appData, activeSchedule } = storeToRefs(store)
const { t, locale } = useI18n()
const importInput = ref<HTMLInputElement | null>(null)
const feedback = ref('')
const feedbackKind = ref<'success' | 'error'>('success')
const expandedShift = ref<string | null>(null)
const openSections = ref<Set<string>>(new Set(['profiles']))

const localeList = getLocaleList()

const cyclePreview = computed(() =>
  Array.from({ length: Math.min(Math.max(activeSchedule.value.cycle.length, 1), 24) }, (_, index) => {
    const date = addCalendarDays(activeSchedule.value.anchorDate, index)
    const dateKey = toDateKey(date)
    return { dateKey, resolved: resolveDay(activeSchedule.value, dateKey), index }
  }),
)

function flash(message: string, kind: 'success' | 'error' = 'success'): void {
  feedback.value = message
  feedbackKind.value = kind
  window.setTimeout(() => {
    if (feedback.value === message) feedback.value = ''
  }, 3500)
}

function toggleSection(id: string): void {
  if (openSections.value.has(id)) {
    openSections.value.delete(id)
  } else {
    openSections.value.add(id)
  }
}

function addProfile(duplicate = false): void {
  store.addSchedule(duplicate)
  flash(t('settings.profileCreated'))
}

function deleteProfile(): void {
  if (appData.value.schedules.length <= 1) {
    flash(t('settings.cannotDeleteLast'), 'error')
    return
  }
  if (!window.confirm(t('settings.deleteProfileConfirm'))) return
  store.deleteSchedule(activeSchedule.value.id)
}

function applyPreset(): void {
  if (!window.confirm(t('settings.applyPresetConfirm'))) return
  store.applyAmericanPreset()
}

function removeShift(id: string): void {
  if (!window.confirm(t('settings.removeShiftConfirm'))) return
  if (!store.removeShift(id)) flash(t('settings.cannotDeleteLast'), 'error')
}

function toggleShift(id: string): void {
  expandedShift.value = expandedShift.value === id ? null : id
}

function changeLocale(newLocale: string): void {
  appData.value.preferences.locale = newLocale
  locale.value = newLocale
  saveLocalePreference(newLocale)
}

function downloadBackup(): void {
  const blob = new Blob([store.exportJson()], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `motiva-shift-backup-${toDateKey(new Date())}.json`
  anchor.click()
  URL.revokeObjectURL(url)
  flash(t('settings.exportSuccess'))
}

async function importBackup(event: Event): Promise<void> {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  try {
    await store.importJson(await file.text())
    flash(t('settings.importSuccess'))
  } catch (error) {
    console.error(error)
    flash(t('settings.importError'), 'error')
  } finally {
    input.value = ''
  }
}

async function resetApp(): Promise<void> {
  if (!window.confirm(t('settings.resetConfirm'))) return
  await store.reset()
  flash(t('settings.resetSuccess'))
}
</script>

<template>
  <div class="page settings-page">
    <div v-if="feedback" class="feedback" :class="`feedback--${feedbackKind}`" role="status">
      {{ feedback }}
    </div>

    <!-- Section: Profiles -->
    <button type="button" class="settings-section-toggle" :aria-expanded="openSections.has('profiles')" @click="toggleSection('profiles')">
      <span>{{ t('settings.profilesTitle') }}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    <div v-if="openSections.has('profiles')" class="settings-section-body">
      <p style="margin-bottom: 0.5rem; font-size: 0.875rem;">{{ t('settings.profilesHelp') }}</p>
      <div class="settings-grid">
        <label class="field">
          <span>{{ t('settings.activeProfile') }}</span>
          <select v-model="appData.activeScheduleId">
            <option v-for="schedule in appData.schedules" :key="schedule.id" :value="schedule.id">
              {{ schedule.title }}
            </option>
          </select>
        </label>
        <div class="settings-grid" style="grid-template-columns: 1fr 1fr;">
          <button type="button" class="button button--secondary" @click="addProfile(false)">
            {{ t('settings.newProfile') }}
          </button>
          <button type="button" class="button button--ghost" @click="addProfile(true)">
            {{ t('settings.duplicateProfile') }}
          </button>
        </div>
        <button type="button" class="button button--danger-ghost" :disabled="appData.schedules.length <= 1" @click="deleteProfile">
          {{ t('settings.deleteProfile') }}
        </button>
      </div>
    </div>

    <!-- Section: Identity -->
    <button type="button" class="settings-section-toggle" :aria-expanded="openSections.has('identity')" @click="toggleSection('identity')">
      <span>{{ t('settings.sectionIdentity') }}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    <div v-if="openSections.has('identity')" class="settings-section-body">
      <div class="settings-grid">
        <label class="field">
          <span>{{ t('settings.calendarTitle') }}</span>
          <input v-model.trim="activeSchedule.title" type="text" :placeholder="t('settings.calendarTitlePlaceholder')" maxlength="60" />
        </label>
        <label class="field">
          <span>{{ t('settings.organization') }}</span>
          <input v-model.trim="activeSchedule.organization" type="text" :placeholder="t('settings.organizationPlaceholder')" maxlength="80" />
        </label>
        <label class="field">
          <span>{{ t('settings.anchorDate') }}</span>
          <input v-model="activeSchedule.anchorDate" type="date" />
        </label>
        <label class="field field--color">
          <span>{{ t('settings.accentColor') }}</span>
          <span class="color-control">
            <input v-model="activeSchedule.accentColor" type="color" />
            <code>{{ activeSchedule.accentColor }}</code>
          </span>
        </label>
      </div>
    </div>

    <!-- Section: Shifts -->
    <button type="button" class="settings-section-toggle" :aria-expanded="openSections.has('shifts')" @click="toggleSection('shifts')">
      <span>{{ t('settings.sectionShifts') }}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    <div v-if="openSections.has('shifts')" class="settings-section-body">
      <p style="margin-bottom: 0.5rem; font-size: 0.875rem;">{{ t('settings.shiftsHelp') }}</p>
      <div class="shift-editor-list">
        <article v-for="shift in activeSchedule.shifts" :key="shift.id" class="shift-editor" :class="{ 'shift-editor--expanded': expandedShift === shift.id }" :style="{ '--editor-color': shift.color }">
          <button type="button" class="shift-editor__toggle" @click="toggleShift(shift.id)">
            <span class="shift-editor__swatch"></span>
            <div class="shift-editor__summary">
              <strong>{{ localizedText(shift.names, locale) }}</strong>
              <small>{{ formatShiftTime(shift) || t('settings.restDay') }}</small>
            </div>
            <span class="shift-editor__abbr">{{ localizedText(shift.abbreviations, locale) }}</span>
            <svg class="shift-editor__chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </button>

          <div v-if="expandedShift === shift.id" class="shift-editor__body">
            <div class="settings-grid">
              <label class="field">
                <span>{{ t('settings.shiftName') }}</span>
                <input v-model.trim="shift.names[locale]" type="text" maxlength="30" :placeholder="t('settings.shiftNamePlaceholder')" />
              </label>
              <div class="settings-grid" style="grid-template-columns: 1fr 1fr;">
                <label class="field">
                  <span>{{ t('settings.abbreviationEs') }}</span>
                  <input v-model.trim="shift.abbreviations.es" type="text" maxlength="4" />
                </label>
                <label class="field">
                  <span>{{ t('settings.abbreviationEn') }}</span>
                  <input v-model.trim="shift.abbreviations.en" type="text" maxlength="4" />
                </label>
              </div>
              <div class="settings-grid" style="grid-template-columns: 1fr 1fr;">
                <label class="field">
                  <span>{{ t('settings.startTime') }}</span>
                  <input v-model="shift.startTime" type="time" :disabled="shift.isRest" />
                </label>
                <label class="field">
                  <span>{{ t('settings.endTime') }}</span>
                  <input v-model="shift.endTime" type="time" :disabled="shift.isRest" />
                </label>
              </div>
              <label class="field field--color">
                <span>{{ t('settings.shiftColor') }}</span>
                <span class="color-control">
                  <input v-model="shift.color" type="color" />
                  <code>{{ shift.color }}</code>
                </span>
              </label>
              <label class="toggle-field toggle-field--boxed">
                <input v-model="shift.isRest" type="checkbox" />
                <span class="toggle" aria-hidden="true"></span>
                <span>{{ t('settings.restDay') }}</span>
              </label>
            </div>
            <button type="button" class="button button--danger-ghost button--full" :disabled="activeSchedule.shifts.length <= 1" @click="removeShift(shift.id)">
              {{ t('settings.removeShift') }}
            </button>
          </div>
        </article>
      </div>

      <button type="button" class="button button--secondary button--full" @click="store.addShift">
        {{ t('settings.addShift') }}
      </button>
    </div>

    <!-- Section: Cycle -->
    <button type="button" class="settings-section-toggle" :aria-expanded="openSections.has('cycle')" @click="toggleSection('cycle')">
      <span>{{ t('settings.sectionCycle') }}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    <div v-if="openSections.has('cycle')" class="settings-section-body">
      <button type="button" class="button button--small button--ghost button--full" style="margin-bottom: 0.5rem;" @click="applyPreset">
        {{ t('settings.applyAmericanPreset') }}
      </button>

      <div v-if="activeSchedule.cycle.length" class="cycle-editor">
        <div v-for="(entry, index) in activeSchedule.cycle" :key="entry.id" class="cycle-row">
          <span class="cycle-row__number">{{ index + 1 }}</span>
          <label class="field field--inline">
            <span class="sr-only">{{ t('settings.cycleDay', { day: index + 1 }) }}</span>
            <select v-model="entry.shiftTypeId">
              <option v-for="shift in activeSchedule.shifts" :key="shift.id" :value="shift.id">
                {{ localizedText(shift.abbreviations, locale) }} — {{ localizedText(shift.names, locale) }}
              </option>
            </select>
          </label>
          <div class="cycle-row__actions">
            <button type="button" class="icon-button icon-button--small" :disabled="index === 0" :aria-label="t('settings.moveUp')" @click="store.moveCycleDay(index, -1)">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 15 7-7 7 7" /></svg>
            </button>
            <button type="button" class="icon-button icon-button--small" :disabled="index === activeSchedule.cycle.length - 1" :aria-label="t('settings.moveDown')" @click="store.moveCycleDay(index, 1)">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7" /></svg>
            </button>
            <button type="button" class="icon-button icon-button--small icon-button--danger" :aria-label="t('settings.removeCycleDay')" @click="store.removeCycleDay(index)">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg>
            </button>
          </div>
        </div>
      </div>
      <div v-else class="empty-state">{{ t('settings.emptyCycle') }}</div>

      <button type="button" class="button button--secondary button--full" :disabled="activeSchedule.shifts.length === 0" @click="store.addCycleDay">
        {{ t('settings.addCycleDay') }}
      </button>

      <div v-if="activeSchedule.cycle.length" class="cycle-preview">
        <h3>{{ t('settings.previewTitle') }}</h3>
        <div class="cycle-preview__track">
          <div
            v-for="item in cyclePreview"
            :key="item.dateKey"
            class="cycle-preview__item"
            :style="{ '--preview-color': item.resolved.shift?.color || '#94A3B8' }"
          >
            <small>{{ item.index + 1 }}</small>
            <strong>{{ item.resolved.shift ? localizedText(item.resolved.shift.abbreviations, locale) : '—' }}</strong>
            <span>{{ item.resolved.shift ? localizedText(item.resolved.shift.names, locale) : t('calendar.noShift') }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Section: Appearance -->
    <button type="button" class="settings-section-toggle" :aria-expanded="openSections.has('appearance')" @click="toggleSection('appearance')">
      <span>{{ t('settings.sectionAppearance') }}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    <div v-if="openSections.has('appearance')" class="settings-section-body">
      <div class="settings-grid">
        <label class="field">
          <span>{{ t('settings.language') }}</span>
          <select :value="appData.preferences.locale" @change="changeLocale(($event.target as HTMLSelectElement).value)">
            <option v-for="loc in localeList" :key="loc.code" :value="loc.code">
              {{ loc.nativeName }}
            </option>
          </select>
        </label>
        <label class="field">
          <span>{{ t('settings.theme') }}</span>
          <select v-model="appData.preferences.theme">
            <option value="system">{{ t('settings.themeSystem') }}</option>
            <option value="light">{{ t('settings.themeLight') }}</option>
            <option value="dark">{{ t('settings.themeDark') }}</option>
          </select>
        </label>
        <label class="field">
          <span>{{ t('settings.weekStart') }}</span>
          <select v-model.number="appData.preferences.weekStartsOn">
            <option :value="1">{{ t('settings.monday') }}</option>
            <option :value="0">{{ t('settings.sunday') }}</option>
          </select>
        </label>
        <label class="field">
          <span>{{ t('settings.density') }}</span>
          <select v-model="appData.preferences.calendarDensity">
            <option value="comfortable">{{ t('settings.comfortable') }}</option>
            <option value="compact">{{ t('settings.compact') }}</option>
          </select>
        </label>
        <label class="toggle-field toggle-field--boxed">
          <input v-model="appData.preferences.showTimes" type="checkbox" />
          <span class="toggle" aria-hidden="true"></span>
          <span>{{ t('settings.showTimes') }}</span>
        </label>
        <label class="toggle-field toggle-field--boxed">
          <input v-model="appData.preferences.useIndividualColors" type="checkbox" />
          <span class="toggle" aria-hidden="true"></span>
          <div>
            <span>{{ t('settings.individualColors') }}</span>
            <small class="toggle-help">{{ t('settings.individualColorsHelp') }}</small>
          </div>
        </label>
      </div>
    </div>

    <!-- Section: Data -->
    <button type="button" class="settings-section-toggle" :aria-expanded="openSections.has('data')" @click="toggleSection('data')">
      <span>{{ t('settings.sectionData') }}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    <div v-if="openSections.has('data')" class="settings-section-body">
      <p style="margin-bottom: 0.5rem; font-size: 0.875rem;">{{ t('settings.dataHelp') }}</p>
      <div class="data-actions">
        <button type="button" class="button button--secondary" @click="downloadBackup">{{ t('settings.exportData') }}</button>
        <button type="button" class="button button--ghost" @click="importInput?.click()">{{ t('settings.importData') }}</button>
        <button type="button" class="button button--danger-ghost" @click="resetApp">{{ t('settings.resetApp') }}</button>
        <input ref="importInput" class="sr-only" type="file" accept="application/json,.json" @change="importBackup" />
      </div>
      <p class="privacy-note">{{ t('settings.localPrivacy') }}</p>
    </div>
  </div>
</template>
