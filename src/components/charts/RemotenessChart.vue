<script setup>
import { computed } from 'vue'
import ChartCanvas from './ChartCanvas.vue'
import { useDashboardState } from '../../state/dashboardState.js'
const { chartData } = useDashboardState()
const data = computed(() => chartData.remoteness.value)
</script>
<template>
  <article class="dash-card"><div class="dash-card-header"><h2>HOSPITALISED INJURIES BY REMOTENESS <span class="mini-info" title="Major Cities, Regional, and Remote breakdown">i</span></h2></div>
    <ChartCanvas :data="data" x-label="Remoteness" />
  </article>
</template>

