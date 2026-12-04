
import { computed, reactive } from 'vue'

const FILTER_DEFAULTS = { year: [], remoteness: [], roadUser: [], sex: [], age: [], counterparty: [], state: [], firstNation: [] }

const state = reactive({
  loading: true,
  error: '',
  general: [],
  firstNation: [],
  states: [],
  filters: structuredClone(FILTER_DEFAULTS)
})

function parseCsv(csv) {
  const rows = []
  let row = []
  let cell = ''
  let quoted = false

  for (let i = 0; i < csv.length; i += 1) {
    const char = csv[i]
    const next = csv[i + 1]

    if (char === '"' && quoted && next === '"') {
      cell += '"'
      i += 1
    }
    else if (char === '"') quoted = !quoted
    else if (char === ',' && !quoted) {
      row.push(cell)
      cell = ''
    }
    else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && next === '\n') i += 1
      row.push(cell)
      if (row.some((value) => value !== '')) rows.push(row)
      row = []
      cell = ''
    }
    else cell += char
  }

  if (cell || row.length) {
    row.push(cell)
    if (row.some((value) => value !== '')) rows.push(row)
  }

  const headers = rows.shift().map((header) => header.trim())

  return rows.map((values) =>
    Object.fromEntries(
      headers.map((header, index) => [header, values[index] ?? ''])
    )
  )
}

const number = (value) => Number(String(value).replace(/,/g, '')) || 0

const isMissingCategory = (value) => {
  const category = String(value ?? '').trim().toLowerCase()
  return !category || ['missing', 'unknown', 'not stated', 'not specified', 'unspecified', 'not known', 'n/a', 'na', 'null'].includes(category)
}

// Load CSV files from public folder
async function loadRows() {
  const BASE_URL = import.meta.env.BASE_URL

  const [generalCsv, firstNationCsv, stateCsv] = await Promise.all([
    fetch(`${BASE_URL}general.csv`).then((res) => {
      if (!res.ok) throw new Error(`Failed to load general.csv: ${res.status}`)
      return res.text()
    }),

    fetch(`${BASE_URL}first_nation.csv`).then((res) => {
      if (!res.ok) throw new Error(`Failed to load first_nation.csv: ${res.status}`)
      return res.text()
    }),

    fetch(`${BASE_URL}state.csv`).then((res) => {
      if (!res.ok) throw new Error(`Failed to load state.csv: ${res.status}`)
      return res.text()
    })
  ])

  state.general = parseCsv(generalCsv).map((row) => ({
    year: number(row['calendar year']),
    remoteness: row['remoteness area'],
    age: row['age group'],
    sex: row.sex,
    roadUser: row['road user'],
    counterparty: row.counterparty,
    hospitalisations: number(row.hospitalisations)
  }))

  state.firstNation = parseCsv(firstNationCsv).map((row) => ({
    year: number(row['calendar year']),
    status: row['first nations status'],
    hospitalisations: number(row.hospitalisations)
  }))

  state.states = parseCsv(stateCsv).map((row) => ({
    year: number(row['calendar year']),
    state: row['state or territory'],
    hospitalisations: number(row.hospitalisations)
  }))
}

function hasSelection(selected, value) {
  return selected.length === 0 || selected.includes(value)
}

function matchesGeneral(row, filters, includeYear = true) {
  return (!includeYear || hasSelection(filters.year, row.year)) &&
    hasSelection(filters.remoteness, row.remoteness) &&
    hasSelection(filters.roadUser, row.roadUser) &&
    hasSelection(filters.sex, row.sex) &&
    hasSelection(filters.age, row.age) &&
    hasSelection(filters.counterparty, row.counterparty)
}

function groupBy(rows, key) {
  const totals = new Map()

  rows.filter((row) => !isMissingCategory(row[key])).forEach((row) => {
    totals.set(row[key], (totals.get(row[key]) || 0) + row.hospitalisations)
  })

  return [...totals].map(([category, hospitalisations]) => ({
    category,
    hospitalisations
  }))
}

function sum(rows) {
  return rows.reduce((total, row) => total + row.hospitalisations, 0)
}

// Prevent multiple components from loading the same CSV files
let loadPromise = null

export function useDashboardState() {
  if (!loadPromise && state.loading && !state.error) {
    loadPromise = loadRows()
      .catch((error) => {
        state.error = error instanceof Error
          ? error.message
          : 'Unable to load dashboard data.'
      })
      .finally(() => {
        state.loading = false
      })
  }

  const options = computed(() => ({
    years: [...new Set(state.general.map((row) => row.year))].sort((a, b) => a - b),
    remoteness: [...new Set(state.general.map((row) => row.remoteness))].sort(),
    roadUser: [...new Set(state.general.map((row) => row.roadUser))].sort(),
    sex: [...new Set(state.general.map((row) => row.sex))].sort(),
    age: [...new Set(state.general.map((row) => row.age))],
    counterparty: [...new Set(state.general.map((row) => row.counterparty))].sort(),
    states: [...new Set(state.states.map((row) => row.state))].sort(),
    firstNation: [...new Set(state.firstNation.map((row) => row.status))].sort(),
  }))

  const annualRows = computed(() =>
    state.general.filter((row) => matchesGeneral(row, state.filters))
  )

  const yearRows = computed(() =>
    state.general.filter((row) => hasSelection(state.filters.year, row.year))
  )

  const chartData = {
    annual: computed(() => groupBy(annualRows.value, 'year').sort((a, b) => a.category - b.category)),
    remoteness: computed(() => groupBy(yearRows.value.filter((row) => hasSelection(state.filters.remoteness, row.remoteness)), 'remoteness')),
    age: computed(() => groupBy(yearRows.value.filter((row) => hasSelection(state.filters.age, row.age)), 'age')),
    roadUser: computed(() => groupBy(yearRows.value.filter((row) => hasSelection(state.filters.roadUser, row.roadUser)), 'roadUser')),
    sex: computed(() => groupBy(yearRows.value.filter((row) => hasSelection(state.filters.sex, row.sex)), 'sex')),
    states: computed(() => groupBy(state.states.filter((row) => hasSelection(state.filters.year, row.year) && hasSelection(state.filters.state, row.state)), 'state')),
    firstNation: computed(() => groupBy(state.firstNation.filter((row) => hasSelection(state.filters.year, row.year) && hasSelection(state.filters.firstNation, row.status)), 'status')),
  }

  const totalHospitalisations = computed(() => sum(annualRows.value))

  function setFilter(name, value) {
    if (name in state.filters) state.filters[name] = value
  }

  function resetFilters() {
    Object.assign(state.filters, structuredClone(FILTER_DEFAULTS))
  }

  return { state, options, chartData, totalHospitalisations, setFilter, resetFilters }
}
