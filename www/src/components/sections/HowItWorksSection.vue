<script setup lang="ts">
import PipelineDiagram from '../illustrations/PipelineDiagram.vue'

const steps = [
  { title: 'A tool publishes its needs', body: 'The tool\u2019s author posts a short manifest describing what data it reads and writes.' },
  { title: 'The admin enters the URL', body: 'The Dashboard fetches the manifest and pre-fills the registration form automatically.' },
  { title: 'The Dashboard suggests connections', body: 'For each data role, it ranks the existing data structures and recommends the best fit.' },
  { title: 'The admin reviews and decides', body: 'Accept the suggestion, choose another, or create a new structure. Every role must be decided before the tool can join.' },
  { title: 'The tool joins the pool', body: 'Its definition is saved to the shared backbone; every other tool and the dashboard can now route documents to and from it.' },
]
</script>

<template>
  <section id="how" class="section">
    <div class="container">
      <span class="section-eyebrow">How it works</span>
      <h2>From URL to fully connected in five steps.</h2>
      <p class="section-intro">
        Onboarding a tool is a guided process — not a free-for-all. The chain reads what the
        tool needs, suggests how to wire it in, and requires an explicit decision on every
        data role before the tool goes live.
      </p>

      <div class="illustration" style="margin-bottom: 40px;">
        <PipelineDiagram />
      </div>

      <div class="steps">
        <div v-for="(s, i) in steps" :key="i" class="step">
          <h4>{{ s.title }}</h4>
          <p>{{ s.body }}</p>
        </div>
      </div>

      <p style="margin-top: 32px; max-width: 68ch;">
        Notice what a tool author <em>doesn\u2019t</em> have to build: no database, no login system,
        no access-control logic. docPouch handles persistence, authentication, and permissions
        for the whole chain. A tool only declares what data it reads and writes — the backbone
        takes care of storing it safely and making sure only the right people can see it.
      </p>
    </div>
  </section>
</template>