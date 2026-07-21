<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { downloadBackup, readJsonFile } from '@/services/backup'
import { useScheduleStore } from '@/stores/schedule'

const emit = defineEmits<{
  notify: [message: string, isError: boolean]
}>()

const store = useScheduleStore()
const { t } = useI18n()
const fileInput = ref<HTMLInputElement | null>(null)
const isBusy = ref(false)

function exportData(): void {
  downloadBackup(store.buildBackup())
  emit('notify', t('dataTools.exported'), false)
}

async function importData(event: Event): Promise<void> {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  isBusy.value = true
  try {
    const value = await readJsonFile(file)
    await store.importBackup(value)
    emit('notify', t('dataTools.imported'), false)
  } catch (error: unknown) {
    console.error('Backup import failed', error)
    emit('notify', t('dataTools.invalidFile'), true)
  } finally {
    input.value = ''
    isBusy.value = false
  }
}

async function resetData(): Promise<void> {
  if (!window.confirm(t('dataTools.confirmReset'))) return

  isBusy.value = true
  try {
    await store.resetAll()
    emit('notify', t('dataTools.resetDone'), false)
  } catch (error: unknown) {
    console.error('Reset failed', error)
    emit('notify', t('app.persistenceError'), true)
  } finally {
    isBusy.value = false
  }
}
</script>

<template>
  <div class="data-tools">
    <p class="privacy-note">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 5 6v5c0 4.7 3 8.9 7 10 4-1.1 7-5.3 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
      <span>{{ t('dataTools.localOnly') }}</span>
    </p>

    <div class="data-tools__buttons">
      <button class="button button--secondary" type="button" :disabled="isBusy" @click="exportData">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
        </svg>
        {{ t('dataTools.export') }}
      </button>

      <button
        class="button button--secondary"
        type="button"
        :disabled="isBusy"
        @click="fileInput?.click()"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 21V9M7 14l5-5 5 5M5 3h14" />
        </svg>
        {{ t('dataTools.import') }}
      </button>
      <input
        ref="fileInput"
        class="sr-only"
        type="file"
        accept="application/json,.json"
        @change="importData"
      />

      <button
        class="button button--ghost button--danger"
        type="button"
        :disabled="isBusy"
        @click="resetData"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 4v6h6M20 20v-6h-6" />
          <path d="M5.1 15a8 8 0 0 0 13.2 2.6M18.9 9A8 8 0 0 0 5.7 6.4L4 10" />
        </svg>
        {{ t('dataTools.reset') }}
      </button>
    </div>
  </div>
</template>
