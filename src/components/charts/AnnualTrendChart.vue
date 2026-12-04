<script setup>
import { computed } from 'vue'
import ChartCanvas from './ChartCanvas.vue'
import { useDashboardState } from '../../state/dashboardState.js'
const { chartData } = useDashboardState()
const data = computed(() => chartData.annual.value)
</script>
<template>
  <article class="dash-card"><div class="dash-card-header"><h2>ANNUAL HOSPITALISED INJURIES, 2011–2021 <span class="mini-info" title="Show the trend in general if it is increasing or decreasing">i</span></h2></div>
    <ChartCanvas :data="data" type="line" x-label="Calendar year" />
  </article>
</template>

