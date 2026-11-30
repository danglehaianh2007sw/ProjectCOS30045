<script setup>
import { computed } from 'vue'
import ChartCanvas from './ChartCanvas.vue'
import { useDashboardState } from '../../state/dashboardState.js'
const { chartData } = useDashboardState()
const data = computed(() => chartData.roadUser.value)
</script>
<template>
  <article class="dash-card"><div class="dash-card-header"><h2>HOSPITALISED INJURIES BY ROAD USER</h2></div>
    <ChartCanvas :data="data" x-label="Hospitalisations" horizontal />
  </article>
</template>

