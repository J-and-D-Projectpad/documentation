<script setup lang="ts">
</script>

<template>
  <svg viewBox="0 0 520 420" role="img" aria-label="Hub diagram: specialist tools connected through a shared document backbone" fill="none" xmlns="http://www.w3.org/2000/svg">
    <title>Toolchain hub diagram</title>
    <defs>
      <linearGradient id="hub-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.25"/>
        <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.08"/>
      </linearGradient>
      <linearGradient id="tool-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--text-h)" stop-opacity="0.08"/>
        <stop offset="100%" stop-color="var(--text-h)" stop-opacity="0.02"/>
      </linearGradient>
      <filter id="hub-shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="var(--text-h)" flood-opacity="0.12"/>
      </filter>
    </defs>

    <!-- flow lines (dashed, animated) -->
    <g stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 5" stroke-linecap="round" opacity="0.55">
      <line x1="260" y1="210" x2="120" y2="80"/>
      <line x1="260" y1="210" x2="400" y2="80"/>
      <line x1="260" y1="210" x2="120" y2="340"/>
      <line x1="260" y1="210" x2="400" y2="340"/>
      <line x1="260" y1="210" x2="60" y2="210"/>
      <line x1="260" y1="210" x2="460" y2="210"/>
    </g>

    <!-- center hub: docPouch backbone -->
    <g filter="url(#hub-shadow)">
      <circle cx="260" cy="210" r="64" fill="url(#hub-grad)" stroke="var(--accent)" stroke-width="2"/>
      <rect x="240" y="190" width="40" height="30" rx="4" fill="var(--accent)" opacity="0.85"/>
      <line x1="248" y1="200" x2="272" y2="200" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
      <line x1="248" y1="208" x2="272" y2="208" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
      <line x1="248" y1="216" x2="264" y2="216" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
      <text x="260" y="270" text-anchor="middle" fill="var(--text-h)" font-size="13" font-weight="600" font-family="var(--sans)">docPouch</text>
    </g>

    <!-- tool cards -->
    <g filter="url(#hub-shadow)">
      <rect x="70" y="48" width="100" height="64" rx="10" fill="url(#tool-grad)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="120" y="82" text-anchor="middle" fill="var(--text-h)" font-size="14" font-weight="600" font-family="var(--sans)">SWOT</text>
      <text x="120" y="100" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">analysis</text>
    </g>
    <g filter="url(#hub-shadow)">
      <rect x="350" y="48" width="100" height="64" rx="10" fill="url(#tool-grad)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="400" y="82" text-anchor="middle" fill="var(--text-h)" font-size="14" font-weight="600" font-family="var(--sans)">PESTLE</text>
      <text x="400" y="100" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">analysis</text>
    </g>
    <g filter="url(#hub-shadow)">
      <rect x="70" y="308" width="100" height="64" rx="10" fill="url(#tool-grad)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="120" y="342" text-anchor="middle" fill="var(--text-h)" font-size="14" font-weight="600" font-family="var(--sans)">Criteria</text>
      <text x="120" y="360" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">tool</text>
    </g>
    <g filter="url(#hub-shadow)">
      <rect x="350" y="308" width="100" height="64" rx="10" fill="url(#tool-grad)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="400" y="342" text-anchor="middle" fill="var(--text-h)" font-size="14" font-weight="600" font-family="var(--sans)">Scoring</text>
      <text x="400" y="360" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">tool</text>
    </g>
    <g filter="url(#hub-shadow)">
      <rect x="10" y="178" width="100" height="64" rx="10" fill="url(#tool-grad)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="60" y="212" text-anchor="middle" fill="var(--text-h)" font-size="14" font-weight="600" font-family="var(--sans)">Alt.</text>
      <text x="60" y="230" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">tool</text>
    </g>
    <g filter="url(#hub-shadow)">
      <rect x="410" y="178" width="100" height="64" rx="10" fill="url(#tool-grad)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="460" y="212" text-anchor="middle" fill="var(--text-h)" font-size="14" font-weight="600" font-family="var(--sans)">Report</text>
      <text x="460" y="230" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">tool</text>
    </g>
  </svg>
</template>