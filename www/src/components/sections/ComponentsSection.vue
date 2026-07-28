<script setup lang="ts">
import TwoComponentsDiagram from '../illustrations/TwoComponentsDiagram.vue'

const components = [
  {
    title: 'docPouch',
    tag: 'Shared backbone',
    body: 'A self-contained document store that holds every document and data structure in the chain. No separate database server to provision — it ships with file-based storage built in, and handles access control so the right people see the right documents. Because docPouch owns persistence and authentication, individual tools do not have to — they can focus on their analysis and delegate storing data and verifying users to the backbone.',
  },
  {
    title: 'Dashboard (TCB)',
    tag: 'Admin cockpit & visibility layer',
    body: 'The central admin surface for the entire toolchain. Register tools, create and map data structures, maintain the tool pool, visualise document flows, and define Data Import Templates — all in one place. Secured with single sign-on and the single source of truth for which tools exist, what they consume or produce, and how data flows between them.',
  },
]
</script>

<template>
  <section id="components" class="section">
    <div class="container">
      <span class="section-eyebrow">The two parts</span>
      <h2>One chain, two simple parts.</h2>
      <p class="section-intro">
        A toolchain is made of two components with clearly separated jobs. Each does one
        thing well, and together they form a complete, maintainable system.
      </p>

      <div class="card-grid-2" style="margin-bottom: 40px;">
        <div v-for="c in components" :key="c.title" class="card">
          <span class="section-eyebrow">{{ c.tag }}</span>
          <h3>{{ c.title }}</h3>
          <p>{{ c.body }}</p>
        </div>
      </div>

      <div class="illustration">
        <TwoComponentsDiagram />
      </div>
    </div>
  </section>
</template>