<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <div class="ad-placeholder" role="complementary" :aria-label="t('advertising.placeholder')">
    <span class="ad-placeholder__label">{{ t('advertising.placeholder') }}</span>
  </div>
</template>

<style scoped>
.ad-placeholder {
  width: 100%;
  min-height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-top: 1px solid var(--border);
  background: var(--surface-soft);
}

.ad-placeholder__label {
  color: var(--text-faint);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
</style>
