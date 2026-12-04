<script setup>
import { computed } from 'vue'
import ChartCanvas from './ChartCanvas.vue'
import { useDashboardState } from '../../state/dashboardState.js'
const { chartData } = useDashboardState()
const ageOrder = ['0-7', '8-16', '17-25', '26-39', '40-64', '65-74', '75+']
const data = computed(() => [...chartData.age.value].sort((a, b) => ageOrder.indexOf(a.category) - ageOrder.indexOf(b.category)))
</script>
<template>
  <article class="dash-card"><div class="dash-card-header"><h2>HOSPITALISED INJURIES BY AGE GROUP <span class="mini-info" title="Which age group has the highest number of hospitalizations?
Example: Teenagers => Restrict teenagers' driving privileges.">i</span></h2></div>
    <ChartCanvas :data="data" x-label="Age group" />
  </article>
</template>

