<script setup lang="ts">
import FourModePicker from '../illustrations/FourModePicker.vue'

const pillars = [
  {
    title: 'Any tool can join',
    body: 'A tool simply publishes a short description file — a manifest. An admin pastes its URL; the chain reads the description and pre-fills everything it can. No bespoke integration code, no vendor lock-in.',
    icon: 'plug',
  },
  {
    title: 'We suggest the connections',
    body: 'When a tool joins, the chain automatically compares the data it needs against the data structures already in use and recommends the best matches. The admin accepts the suggestion, picks a different one, creates a new structure, or defers — full control, minimal manual work.',
    icon: 'match',
  },
  {
    title: 'Reuse the bits you need',
    body: "One tool doesn't have to consume another tool's entire output. Data Import Templates let you say \"I only want the labels from the PESTLE report\" — the chain handles the rest. Partial data, no waste.",
    icon: 'slice',
  },
  {
    title: 'Storage that comes with you',
    body: 'The shared backbone (docPouch) is self-contained: a file-based document store that needs no separate database server to provision or administer. Run it persisted for production, or in-memory for development and testing — the same tools, no rewrites.',
    icon: 'database',
  },
]
</script>

<template>
  <section id="flexibility" class="section">
    <div class="container">
      <span class="section-eyebrow">Built for flexibility</span>
      <h2>Four ways the chain adapts to you.</h2>
      <p class="section-intro">
        Toolchain is not a monolith. It is designed so that tools and data structures
        can change without breaking anything — and the backbone ships with the storage
        built in, so there is no separate database to stand up.
      </p>

      <div class="card-grid-2" style="margin-bottom: 40px;">
        <div v-for="p in pillars" :key="p.title" class="card">
          <h3>{{ p.title }}</h3>
          <p>{{ p.body }}</p>
        </div>
      </div>

      <div class="illustration">
        <FourModePicker />
      </div>
      <p class="text-center" style="margin-top: 16px; color: var(--text); font-size: 15px;">
        For every data role a tool declares, the admin chooses one of four modes.
      </p>
    </div>
  </section>
</template>