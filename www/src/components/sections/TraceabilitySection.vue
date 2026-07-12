<script setup lang="ts">
import ProvenanceTree from '../illustrations/ProvenanceTree.vue'
</script>

<template>
  <section id="traceability" class="section">
    <div class="container">
      <span class="section-eyebrow">Every decision is traceable</span>
      <h2>When the board asks "how did we get here?", you have the answer.</h2>
      <p class="section-intro">
        Every document produced inside the chain records which documents fed into it. So a
        final recommendation can be traced backwards — through scoring, alternatives, criteria
        — all the way to the original inputs. No manual audit trail to maintain.
      </p>

      <div class="illustration">
        <ProvenanceTree />
      </div>

      <p>
        This source tracking is built in, not bolted on. Tools that declare incoming data
        structures must record the IDs of the documents they consumed. The result is an
        auditable lineage that regulators, auditors, and second-guessers can follow without
        asking anyone to re-create their reasoning.
      </p>
    </div>
  </section>
</template>