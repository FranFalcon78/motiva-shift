<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useScheduleStore } from '@/stores/schedule'
import CycleEditor from './CycleEditor.vue'
import DataTools from './DataTools.vue'
import ShiftEditor from './ShiftEditor.vue'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  close: []
  notify: [message: string, isError: boolean]
}>()

const store = useScheduleStore()
const { t } = useI18n()
const closeButton = ref<HTMLButtonElement | null>(null)

watch(
  () => props.open,
  async (open) => {
    document.body.classList.toggle('drawer-open', open)
    if (open) {
      await nextTick()
      closeButton.value?.focus()
    }
  },
)

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && props.open) emit('close')
}

function forwardNotify(message: string, isError: boolean): void {
  emit('notify', message, isError)
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.classList.remove('drawer-open')
})
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="drawer-backdrop" @click.self="emit('close')">
        <aside
          class="settings-drawer"
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-title"
        >
          <header class="settings-drawer__header">
            <div>
              <p class="eyebrow">Motiva Shift</p>
              <h2 id="settings-title">{{ t('settings.title') }}</h2>
              <p>{{ t('settings.subtitle') }}</p>
            </div>
            <button
              ref="closeButton"
              class="icon-button icon-button--subtle"
              type="button"
              :aria-label="t('settings.close')"
              @click="emit('close')"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </header>

          <div class="settings-drawer__content">
            <section class="settings-section">
              <header class="settings-section__header">
                <h3>{{ t('settings.general') }}</h3>
              </header>

              <div class="form-grid">
                <label class="form-field form-field--wide">
                  <span class="field-label">{{ t('settings.calendarTitle') }}</span>
                  <input v-model="store.config.title" type="text" maxlength="60" />
                </label>

                <label class="form-field form-field--wide">
                  <span class="field-label">{{ t('settings.anchorDate') }}</span>
                  <input v-model="store.config.anchorDate" type="date" />
                  <small>{{ t('settings.anchorHelp') }}</small>
                </label>

                <label class="form-field">
                  <span class="field-label">{{ t('settings.language') }}</span>
                  <select v-model="store.config.locale">
                    <option value="es">Español</option>
                    <option value="en">English</option>
                  </select>
                </label>

                <label class="form-field">
                  <span class="field-label">{{ t('settings.theme') }}</span>
                  <select v-model="store.config.theme">
                    <option value="system">{{ t('settings.themeSystem') }}</option>
                    <option value="light">{{ t('settings.themeLight') }}</option>
                    <option value="dark">{{ t('settings.themeDark') }}</option>
                  </select>
                </label>
              </div>
            </section>

            <section class="settings-section">
              <header class="settings-section__header">
                <h3>{{ t('settings.shifts') }}</h3>
                <p>{{ t('settings.shiftsHelp') }}</p>
              </header>
              <ShiftEditor />
            </section>

            <section class="settings-section">
              <header class="settings-section__header">
                <h3>{{ t('settings.cycle') }}</h3>
                <p>{{ t('settings.cycleHelp') }}</p>
              </header>
              <CycleEditor />
            </section>

            <section class="settings-section">
              <header class="settings-section__header">
                <h3>{{ t('settings.data') }}</h3>
                <p>{{ t('settings.dataHelp') }}</p>
              </header>
              <DataTools @notify="forwardNotify" />
            </section>
          </div>

          <footer class="settings-drawer__footer">
            <span>Motiva Shift v0.1.0</span>
            <button class="button button--primary" type="button" @click="emit('close')">
              {{ t('common.close') }}
            </button>
          </footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>
