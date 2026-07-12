<script setup lang="ts">
import LinearFlowDiagram from '../illustrations/LinearFlowDiagram.vue'
</script>

<template>
  <section id="what" class="section">
    <div class="container">
      <span class="section-eyebrow">What is a toolchain?</span>
      <h2>Tools that hand off to each other, on their own.</h2>
      <p class="section-intro">
        A toolchain is a set of independent, purpose-built tools that exchange documents
        through a shared, secure backbone. The output of one tool becomes the input of the
        next — no copy-paste, no email attachments, no re-keying.
      </p>
      <div class="illustration">
        <LinearFlowDiagram />
      </div>
      <p>
        Each tool keeps doing what it does best — a SWOT tool stays a SWOT tool, a PESTLE
        tool stays a PESTLE tool. The chain simply connects them so the documents they
        produce flow automatically to whoever needs them next.
      </p>
    </div>
  </section>
</template>