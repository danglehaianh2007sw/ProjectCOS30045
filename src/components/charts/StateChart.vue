<script setup>
import { computed } from 'vue'
import ChartCanvas from './ChartCanvas.vue'
import { useDashboardState } from '../../state/dashboardState.js'
const { chartData } = useDashboardState()
const data = computed(() => chartData.states.value)
</script>
<template>
  <article class="dash-card"><div class="dash-card-header"><h2>STATE &amp; TERRITORY HOSPITALISATIONS</h2></div>
    <ChartCanvas :data="data" x-label="State / territory" />
  </article>
</template>

