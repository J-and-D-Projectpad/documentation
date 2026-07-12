<script setup lang="ts">
import UseCaseFlow from '../illustrations/UseCaseFlow.vue'

const steps = [
  'A PESTLE tool produces an environmental analysis.',
  'A SWOT tool imports just the labels it needs via a Data Import Template — no need for the whole PESTLE document.',
  'A criteria tool defines the decision criteria and their weights.',
  'A scoring tool imports the alternatives and the criteria, and produces scores.',
  'Every step records its sources. The final recommendation is fully traceable back to the PESTLE inputs.',
]
</script>

<template>
  <section id="example" class="section">
    <div class="container">
      <span class="section-eyebrow">A worked example</span>
      <h2>Strategic options assessment, end to end.</h2>
      <p class="section-intro">
        Here is how a typical strategic assessment flows through a toolchain. Each step is a
        separate tool; each arrow is a document that remembers where it came from.
      </p>

      <div class="illustration" style="margin-bottom: 32px;">
        <UseCaseFlow />
      </div>

      <ol style="max-width: 60ch; line-height: 1.7; padding-left: 1.2em;">
        <li v-for="(s, i) in steps" :key="i" style="margin-bottom: 8px;">{{ s }}</li>
      </ol>
    </div>
  </section>
</template>