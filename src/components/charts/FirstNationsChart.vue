<script setup>
import { computed } from 'vue'
import ChartCanvas from './ChartCanvas.vue'
import { useDashboardState } from '../../state/dashboardState.js'
const { chartData } = useDashboardState()
const data = computed(() => chartData.firstNation.value)
</script>
<template>
  <article class="dash-card"><div class="dash-card-header"><h2>FIRST NATIONS STATUS SHARE <span class="mini-info" title="First Nations records divided by the matching general.csv total">i</span></h2></div>
    <ChartCanvas :data="data" x-label="First Nations status" />
  </article>
</template>

