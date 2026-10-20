<script setup lang="ts">
</script>

<template>
  <svg viewBox="0 0 640 200" role="img" aria-label="Linear flow: tools connected by documents, each document remembering its source" fill="none" xmlns="http://www.w3.org/2000/svg">
    <title>Tool-to-tool document flow</title>
    <defs>
      <linearGradient id="lf-tool" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--text-h)" stop-opacity="0.1"/>
        <stop offset="100%" stop-color="var(--text-h)" stop-opacity="0.02"/>
      </linearGradient>
      <linearGradient id="lf-doc" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.06"/>
      </linearGradient>
      <filter id="lf-shadow">
        <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="var(--text-h)" flood-opacity="0.1"/>
      </filter>
    </defs>

    <!-- Tool A -->
    <g filter="url(#lf-shadow)">
      <rect x="20" y="70" width="110" height="60" rx="12" fill="url(#lf-tool)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="75" y="96" text-anchor="middle" fill="var(--text-h)" font-size="15" font-weight="600" font-family="var(--sans)">PESTLE</text>
      <text x="75" y="114" text-anchor="middle" fill="var(--text)" font-size="12" font-family="var(--sans)">Tool</text>
    </g>

    <!-- arrow + doc A -->
    <g stroke="var(--accent)" stroke-width="2" stroke-linecap="round">
      <line x1="135" y1="100" x2="179" y2="100" stroke-dasharray="5 4"/>
      <polyline points="172,94 180,100 172,106" fill="none"/>
    </g>
    <g filter="url(#lf-shadow)">
      <rect x="185" y="78" width="100" height="44" rx="8" fill="url(#lf-doc)" stroke="var(--accent-border)" stroke-width="1.5"/>
      <text x="235" y="96" text-anchor="middle" fill="var(--text-h)" font-size="12" font-weight="600" font-family="var(--sans)">Document</text>
      <text x="235" y="112" text-anchor="middle" fill="var(--accent)" font-size="10" font-family="var(--sans)">sourceDocs: none</text>
    </g>

    <!-- arrow + Tool B -->
    <g stroke="var(--accent)" stroke-width="2" stroke-linecap="round">
      <line x1="290" y1="100" x2="335" y2="100" stroke-dasharray="5 4"/>
      <polyline points="328,94 336,100 328,106" fill="none"/>
    </g>
    <g filter="url(#lf-shadow)">
      <rect x="340" y="70" width="110" height="60" rx="12" fill="url(#lf-tool)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="395" y="96" text-anchor="middle" fill="var(--text-h)" font-size="15" font-weight="600" font-family="var(--sans)">SWOT</text>
      <text x="395" y="114" text-anchor="middle" fill="var(--text)" font-size="12" font-family="var(--sans)">Tool</text>
    </g>

    <!-- arrow + doc B -->
    <g stroke="var(--accent)" stroke-width="2" stroke-linecap="round">
      <line x1="455" y1="100" x2="505" y2="100" stroke-dasharray="5 4"/>
      <polyline points="498,94 506,100 498,106" fill="none"/>
    </g>
    <g filter="url(#lf-shadow)">
      <rect x="510" y="78" width="110" height="44" rx="8" fill="url(#lf-doc)" stroke="var(--accent-border)" stroke-width="1.5"/>
      <text x="565" y="96" text-anchor="middle" fill="var(--text-h)" font-size="12" font-weight="600" font-family="var(--sans)">Document</text>
      <text x="565" y="112" text-anchor="middle" fill="var(--accent)" font-size="10" font-family="var(--sans)">sourceDocs: doc A</text>
    </g>
  </svg>
</template>