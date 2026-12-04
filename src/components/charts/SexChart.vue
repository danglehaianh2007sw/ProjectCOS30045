<script setup>
import { computed } from 'vue'
import ChartCanvas from './ChartCanvas.vue'
import { useDashboardState } from '../../state/dashboardState.js'
const { chartData } = useDashboardState()
const data = computed(() => chartData.sex.value)
</script>
<template>
  <article class="dash-card"><div class="dash-card-header"><h2>HOSPITALISED INJURIES BY SEX <span class="mini-info" title="Explore which gender has the higher number of hospitalizations. Example: Males => the reasons could include more stressfull jobs">i</span></h2></div><ChartCanvas :data="data" x-label="Sex" /></article>
</template>
