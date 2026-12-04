<script setup>
import { computed } from 'vue'
import ChartCanvas from './ChartCanvas.vue'
import { useDashboardState } from '../../state/dashboardState.js'
const { chartData } = useDashboardState()
const data = computed(() => chartData.firstNation.value)
</script>
<template>
  <article class="dash-card"><div class="dash-card-header"><h2>FIRST NATIONS STATUS SHARE <span class="mini-info" title="Explore the distribution of First Nations status across the dataset. Example: Different statuses may have varying levels of hospitalization rates because of differences in education and culture">i</span></h2></div>
    <ChartCanvas :data="data" x-label="First Nations status" />
  </article>
</template>

