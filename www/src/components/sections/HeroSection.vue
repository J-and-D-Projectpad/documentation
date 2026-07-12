<script setup lang="ts">
import ToolchainHubDiagram from '../illustrations/ToolchainHubDiagram.vue'
</script>

<template>
  <section id="top" class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <span class="section-eyebrow">Toolchain</span>
        <h1>Connect your decision tools. Share data. Trace every step.</h1>
        <p class="hero-sub">
          Toolchain links the specialist analysis tools your teams already use into one
          continuous, auditable workflow — without forcing anyone to change how they work.
        </p>
        <div class="hero-ctas">
          <a href="#how" class="btn btn-primary">See how it works</a>
          <a href="#flexibility" class="btn btn-secondary">Explore the flexibility</a>
        </div>
      </div>
      <div class="hero-art illustration">
        <ToolchainHubDiagram />
      </div>
    </div>
  </section>
</template>