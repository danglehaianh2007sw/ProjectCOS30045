<script setup>
import { computed } from 'vue'
import ChartCanvas from './ChartCanvas.vue'
import { useDashboardState } from '../../state/dashboardState.js'
const { chartData } = useDashboardState()
const data = computed(() => chartData.remoteness.value)
</script>
<template>
  <article class="dash-card"><div class="dash-card-header"><h2>HOSPITALISED INJURIES BY REMOTENESS <span class="mini-info" title="Show which kind of areas have the highest number of hospitalizations to detect the reason. Example: Remote areas => maybe the traffic infrastructure is less developed">i</span></h2></div>
    <ChartCanvas :data="data" x-label="Remoteness" />
  </article>
</template>

