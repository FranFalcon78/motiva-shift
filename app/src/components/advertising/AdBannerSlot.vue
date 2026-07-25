<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useAdvertisingStore } from '../../stores/advertising'
import AdBannerPlaceholder from './AdBannerPlaceholder.vue'

const adStore = useAdvertisingStore()
const { bannerActive, demoActive } = storeToRefs(adStore)

const showBanner = computed(() => bannerActive.value || demoActive.value)
</script>

<template>
  <div v-if="showBanner" class="ad-banner-slot" :class="{ 'ad-banner-slot--demo': demoActive }">
    <AdBannerPlaceholder v-if="demoActive" />
    <div v-else class="ad-banner-slot__live" aria-hidden="true"></div>
  </div>
</template>

<style scoped>
.ad-banner-slot {
  width: 100%;
  max-width: var(--app-max-width);
  margin: 0 auto;
  flex-shrink: 0;
}

.ad-banner-slot--demo {
  opacity: 1;
}

.ad-banner-slot__live {
  width: 100%;
  min-height: 50px;
}
</style>
