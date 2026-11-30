<script setup>
import { nextTick, onMounted, ref, watch } from 'vue'
import * as d3 from 'd3'
import Barchart from '../../chartlib/Barchart.js'
import Linechart from '../../chartlib/Linechart.js'

const props = defineProps({
  data: { type: Array, default: () => [] },
  type: { type: String, default: 'bar' },
  xLabel: { type: String, default: 'Category' },
  yLabel: { type: String, default: 'Hospitalisations' },
  horizontal: { type: Boolean, default: false },
})

const svg = ref(null)

function draw() {
  if (!svg.value) return
  const target = svg.value
  target.replaceChildren()
  if (!props.data.length) return

  let chart
  if (props.type === 'line') {
    chart = new Linechart(d3.select(target), props.data, 'category', 'hospitalisations')
    chart.setXLabel(props.xLabel)
    chart.setYLabel(props.yLabel)
    chart.setLineColor('#52796f')
    chart.setPointColor('#294d46')
    chart.setPointHoverColor('#84a98c')
  } else {
    chart = new Barchart(d3.select(target), props.data, 'category', 'hospitalisations')
    chart.setXLabel(props.xLabel)
    chart.setYLabel(props.yLabel)
    chart.setFillColor('#52796f')
    chart.setHoverColor('#294d46')
    if (props.horizontal) chart.switchDirection()
  }
  chart.render()
}

onMounted(() => nextTick(draw))
watch(() => props.data, () => nextTick(draw), { deep: true })
</script>

<template>
  <div class="chart-canvas" :class="{ 'chart-empty': !data.length }" role="img">
    <svg ref="svg" viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true"></svg>
    <p v-if="!data.length" class="chart-empty-message">No records match this selection.</p>
  </div>
</template>
