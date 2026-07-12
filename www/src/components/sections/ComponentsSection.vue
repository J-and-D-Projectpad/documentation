<script setup lang="ts">
import ThreeComponentsDiagram from '../illustrations/ThreeComponentsDiagram.vue'

const components = [
  {
    title: 'docPouch',
    tag: 'Shared backbone',
    body: 'A self-contained document store that holds every document and data structure in the chain. No separate database server to provision — it ships with file-based storage built in, and handles access control so the right people see the right documents. Because docPouch owns persistence and authentication, individual tools do not have to — they can focus on their analysis and delegate storing data and verifying users to the backbone.',
  },
  {
    title: 'ToolManager (TTM)',
    tag: 'Admin cockpit',
    body: 'Where tools are registered, data structures are created and mapped, and the tool pool is maintained. Admin-only, secured with single sign-on. It is the single source of truth for which tools exist and what they consume or produce.',
  },
  {
    title: 'Dashboard (TCB)',
    tag: 'Visibility layer',
    body: 'Visualises how documents actually flow between tools and lets you define Data Import Templates for partial data reuse. The place to see the whole chain at a glance.',
  },
]
</script>

<template>
  <section id="components" class="section">
    <div class="container">
      <span class="section-eyebrow">The three parts</span>
      <h2>One chain, three simple parts.</h2>
      <p class="section-intro">
        A toolchain is made of three components with clearly separated jobs. Each does one
        thing well, and together they form a complete, maintainable system.
      </p>

      <div class="card-grid-3" style="margin-bottom: 40px;">
        <div v-for="c in components" :key="c.title" class="card">
          <span class="section-eyebrow">{{ c.tag }}</span>
          <h3>{{ c.title }}</h3>
          <p>{{ c.body }}</p>
        </div>
      </div>

      <div class="illustration">
        <ThreeComponentsDiagram />
      </div>
    </div>
  </section>
</template>