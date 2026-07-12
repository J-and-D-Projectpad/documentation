<script setup lang="ts">
</script>

<template>
  <svg viewBox="0 0 460 340" role="img" aria-label="Provenance tree: a final recommendation traced back through scoring, alternatives, criteria, and raw input" fill="none" xmlns="http://www.w3.org/2000/svg">
    <title>Document provenance tree</title>
    <defs>
      <linearGradient id="pt-top" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.3"/>
        <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.1"/>
      </linearGradient>
      <linearGradient id="pt-mid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.05"/>
      </linearGradient>
      <linearGradient id="pt-leaf" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--text-h)" stop-opacity="0.08"/>
        <stop offset="100%" stop-color="var(--text-h)" stop-opacity="0.02"/>
      </linearGradient>
      <filter id="pt-shadow">
        <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="var(--text-h)" flood-opacity="0.12"/>
      </filter>
    </defs>

    <!-- root: Recommendation -->
    <g filter="url(#pt-shadow)">
      <rect x="140" y="20" width="180" height="48" rx="10" fill="url(#pt-top)" stroke="var(--accent)" stroke-width="2"/>
      <text x="230" y="50" text-anchor="middle" fill="var(--text-h)" font-size="15" font-weight="600" font-family="var(--sans)">Recommendation</text>
    </g>

    <!-- connectors from root -->
    <path d="M230,68 L230,90 L150,90 L150,110" stroke="var(--accent)" stroke-width="1.5" fill="none" opacity="0.6" stroke-dasharray="4 3"/>
    <path d="M230,68 L230,90 L310,90 L310,110" stroke="var(--accent)" stroke-width="1.5" fill="none" opacity="0.6" stroke-dasharray="4 3"/>

    <!-- mid: Scoring & Alternatives -->
    <g filter="url(#pt-shadow)">
      <rect x="80" y="110" width="140" height="44" rx="9" fill="url(#pt-mid)" stroke="var(--accent-border)" stroke-width="1.5"/>
      <text x="150" y="138" text-anchor="middle" fill="var(--text-h)" font-size="13" font-weight="600" font-family="var(--sans)">Scoring</text>
    </g>
    <g filter="url(#pt-shadow)">
      <rect x="240" y="110" width="140" height="44" rx="9" fill="url(#pt-mid)" stroke="var(--accent-border)" stroke-width="1.5"/>
      <text x="310" y="138" text-anchor="middle" fill="var(--text-h)" font-size="13" font-weight="600" font-family="var(--sans)">Alternatives</text>
    </g>

    <!-- connectors to leaves -->
    <path d="M150,154 L150,176 L80,176 L80,196" stroke="var(--accent)" stroke-width="1.5" fill="none" opacity="0.45" stroke-dasharray="4 3"/>
    <path d="M150,154 L150,196" stroke="var(--accent)" stroke-width="1.5" fill="none" opacity="0.45" stroke-dasharray="4 3"/>
    <path d="M310,154 L310,176 L380,176 L380,196" stroke="var(--accent)" stroke-width="1.5" fill="none" opacity="0.45" stroke-dasharray="4 3"/>
    <path d="M310,154 L310,196" stroke="var(--accent)" stroke-width="1.5" fill="none" opacity="0.45" stroke-dasharray="4 3"/>

    <!-- leaves -->
    <g filter="url(#pt-shadow)">
      <rect x="20" y="196" width="120" height="40" rx="8" fill="url(#pt-leaf)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="80" y="221" text-anchor="middle" fill="var(--text-h)" font-size="12" font-family="var(--sans)">Criteria</text>
    </g>
    <g filter="url(#pt-shadow)">
      <rect x="150" y="196" width="120" height="40" rx="8" fill="url(#pt-leaf)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="210" y="221" text-anchor="middle" fill="var(--text-h)" font-size="12" font-family="var(--sans)">Weights</text>
    </g>
    <g filter="url(#pt-shadow)">
      <rect x="170" y="252" width="120" height="40" rx="8" fill="url(#pt-leaf)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="230" y="277" text-anchor="middle" fill="var(--text-h)" font-size="12" font-family="var(--sans)">PESTLE input</text>
    </g>
    <g filter="url(#pt-shadow)">
      <rect x="320" y="196" width="120" height="40" rx="8" fill="url(#pt-leaf)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="380" y="221" text-anchor="middle" fill="var(--text-h)" font-size="12" font-family="var(--sans)">Options</text>
    </g>

    <!-- connector from PESTLE input up to Alternatives -->
    <path d="M230,252 L230,240" stroke="var(--accent)" stroke-width="1.5" fill="none" opacity="0.45" stroke-dasharray="4 3"/>

    <!-- source label -->
    <text x="230" y="316" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="600" font-family="var(--sans)">every document records its sources</text>
  </svg>
</template>