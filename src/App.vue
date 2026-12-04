<script setup>
import FilterPanel from './components/FilterPanel.vue'
import AnnualTrendChart from './components/charts/AnnualTrendChart.vue'
import RemotenessChart from './components/charts/RemotenessChart.vue'
import AgeGroupChart from './components/charts/AgeGroupChart.vue'
import RoadUserChart from './components/charts/RoadUserChart.vue'
import StateChart from './components/charts/StateChart.vue'
import FirstNationsChart from './components/charts/FirstNationsChart.vue'
import SexChart from './components/charts/SexChart.vue'
import { useDashboardState } from './state/dashboardState.js'

const { state, totalHospitalisations } = useDashboardState()
</script>

<template>
  <header class="med-banner">
    <div class="container banner-inner">
      <div class="banner-brand"><div class="logo-white-box">
        <img src="./images/Logo.png" alt="Australian Road Injury Data Visualisation Logo" class="brand-logo" onerror="this.style.display='none'" />
      </div></div>
      <div class="banner-title-group">
        <span class="brand-kicker">AUSTRALIAN ROAD SAFETY RECORDS</span>
        <h1>Hospitalised injuries from road crashes
          <button type="button" class="info-btn" title="National hospitalised road injury records (2011–2021)" aria-label="Dataset overview info">i</button>
        </h1>
        <p class="dept-sub">Road Crash Hospitalisation &amp; Inpatient Bed-Day Analysis</p>
      </div>
      <div class="banner-year-badge"><span class="year-caption">ACTIVE PERIOD</span><strong id="banner-year-display">2011–2021</strong></div>
    </div>
  </header>

  <nav class="pill-nav-bar" aria-label="Dashboard views">
    <div class="container pill-nav-inner">
      <a href="#view-national" class="pill-tab active">Hospitalised injuries</a>
      <a href="#view-equity" class="pill-tab">States &amp; First Nations</a>
      <a href="#view-glossary" class="pill-tab">Glossary &amp; Data Notes</a>
    </div>
  </nav>

  <FilterPanel />

  <main class="container main-dashboard">
    <p v-if="state.loading" class="dashboard-status">Loading records…</p>
    <p v-else-if="state.error" class="dashboard-status dashboard-error">{{ state.error }}</p>
    <section id="view-national" class="bento-dashboard-grid">
      <div class="bento-col">
        <AnnualTrendChart />
        <RemotenessChart />
      </div>
      <div class="bento-center-col">
        <article class="kpi-pill-card">
          <span class="kpi-pill-title">HOSPITALISED INJURIES</span>
          <span class="kpi-pill-sub" id="kpi-period-label">2011–2021</span>
          <strong class="kpi-pill-number" id="kpi-total-cases">{{ totalHospitalisations.toLocaleString() }}</strong>
        </article>
      </div>
      <div class="bento-col">
        <AgeGroupChart />
        <SexChart />
      </div>
    </section>

    <section class="road-user-row"><RoadUserChart /></section>

    <section id="view-equity" class="secondary-grid">
      <StateChart />
      <FirstNationsChart />
    </section>

    <section id="view-glossary" class="glossary-section">
      <div class="dash-card glossary-card">
        <div class="glossary-head"><h2>GLOSSARY &amp; DATASET DEFINITIONS</h2></div>
        <dl class="glossary-grid">
          <div class="glossary-item"><dt>Data Source</dt><dd>National hospital separations data were sourced from the Australian Institute of Health and Welfare (AIHW)
National Hospital Morbidity Database via link: <a href="https://www.bitre.gov.au/publications/ongoing/hospitalised-injury" target="_blank">https://www.bitre.gov.au/publications/ongoing/hospitalised-injury</a></dd></div>
          <div class="glossary-item"><dt>Hospitalised Injury</dt><dd>An injury resulting from a road crash that led to hospital admission, excluding cases where the individual died in the hospital within 30 days of admission.</dd></div>
          <div class="glossary-item"><dt>Geographic Focus</dt><dd>The geographical scope of the analysis, including different regions and areas in Australia.</dd></div>
          <div class="glossary-item"><dt>Data Inconsistencies</dt><dd>From calendar year 2012, Victoria's data is not directly comparable with previous years due to a
break in the series. Victoria changed case inclusion criteria to exclude cases cared for solely in Emergency
Departments from 1 July 2012.<br /><br />
A similar change in NSW occurred from June 2017. The emergency department admission policy was
changed for New South Wales hospitals in 2017.</dd></div>
          <div class="glossary-item"><dt>Road user and Counterparty</dt><dd>Road user type refers to the injured person at the time of injury, Counterparty refers to the vehicle or object contributed to the injury event.</dd></div>
          <div class="glossary-item"><dt>Filtering Criteria</dt><dd>The dataset is filtered by various criteria, including geographic location, time period, and injury severity. Some specific records may be excluded because of confidentiality concerns or missing data.</dd></div>
        </dl>
      </div>
    </section>
  </main>

  <div id="tooltip" class="d3-tooltip" hidden></div>

  <footer class="med-footer">
    <div class="container footer-inner">
      <span>Australian Road Crash Hospitalisation Visualisation (2011–2021)</span>
      <span>Hospital &amp; Bed-Day Analytics</span>
    </div>
  </footer>
</template>
