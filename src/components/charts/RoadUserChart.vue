<script setup>
import { computed } from 'vue'
import ChartCanvas from './ChartCanvas.vue'
import { useDashboardState } from '../../state/dashboardState.js'
const { chartData } = useDashboardState()
const data = computed(() => chartData.roadUser.value)
</script>
<template>
  <article class="dash-card"><div class="dash-card-header"><h2>HOSPITALISED INJURIES BY ROAD USER <span class="mini-info" title="Show which vehicle types have the highest number of hospitalizations. Example: Motorcyclists => change the ensure safety measures are adequate">i</span>
  </h2></div>
    <ChartCanvas :data="data" x-label="Hospitalisations" horizontal />
  </article>
</template>

