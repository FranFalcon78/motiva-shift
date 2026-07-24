<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { SaveState } from '../stores/app'

const props = defineProps<{
  state: SaveState
}>()

const { t } = useI18n()

const label = computed(() => {
  if (props.state === 'saving') return t('app.saving')
  if (props.state === 'error') return t('app.saveError')
  return t('app.saved')
})
</script>

<template>
  <div class="save-status" :class="`save-status--${state}`" role="status" aria-live="polite">
    <span class="save-status__dot" aria-hidden="true"></span>
    <span>{{ label }}</span>
  </div>
</template>
