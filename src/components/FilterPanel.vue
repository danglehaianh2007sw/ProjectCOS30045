<script setup>
import { ref } from 'vue'
import { useDashboardState } from '../state/dashboardState.js'
const { state, options, setFilter, resetFilters } = useDashboardState()
const openMenu = ref('')
const labels = { years: 'YEAR', remoteness: 'REMOTENESS', roadUser: 'ROAD USER', sex: 'SEX', age: 'AGE GROUP', counterparty: 'COUNTERPARTY', states: 'STATE / TERRITORY', firstNation: 'FIRST NATIONS' }
const filterKeys = { years: 'year', states: 'state' }
function keyFor(optionName) { return filterKeys[optionName] || optionName }
function toggle(optionName, value, checked) {
  const key = keyFor(optionName)
  const selected = new Set(state.filters[key] || [])
  if (checked) selected.add(value)
  else selected.delete(value)
  setFilter(key, [...selected])
}
function summary(optionName) {
  const selected = state.filters[keyFor(optionName)] || []
  if (!selected.length) return 'All'
  if (selected.length === 1) return String(selected[0])
  return `${selected.length} selected`
}
</script>
<template>
  <section class="red-filter-strip" aria-label="Dataset filters">
    <div class="container filter-panel">
      <div v-for="(values, name) in options" :key="name" class="filter-dropdown">
        <button type="button" class="filter-dropdown-button" :aria-expanded="openMenu === name" @click="openMenu = openMenu === name ? '' : name">
          <span>{{ labels[name] }}</span><strong>{{ summary(name) }}</strong><span aria-hidden="true">▾</span>
        </button>
        <fieldset v-if="openMenu === name" class="filter-dropdown-menu">
          <legend class="visually-hidden">{{ labels[name] }}</legend>
          <label class="filter-check filter-select-all">
            <input type="checkbox" :checked="(state.filters[keyFor(name)] || []).length === 0" @change="setFilter(keyFor(name), [])">
            <span>All</span>
          </label>
          <label v-for="value in values" :key="value" class="filter-check">
          <input type="checkbox" :checked="(state.filters[keyFor(name)] || []).includes(value)" @change="toggle(name, value, $event.target.checked)">
            <span>{{ value }}</span>
          </label>
        </fieldset>
      </div>
      <button type="button" class="reset-pill" @click="resetFilters">RESET</button>
    </div>
  </section>
</template>
