<script setup lang="ts">
</script>

<template>
  <svg viewBox="0 0 560 320" role="img" aria-label="Two components: Tools at top, Dashboard registering and visualising them, docPouch as backbone" fill="none" xmlns="http://www.w3.org/2000/svg">
    <title>Toolchain components architecture</title>
    <defs>
      <linearGradient id="tc-tool" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--text-h)" stop-opacity="0.1"/>
        <stop offset="100%" stop-color="var(--text-h)" stop-opacity="0.02"/>
      </linearGradient>
      <linearGradient id="tc-accent" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.06"/>
      </linearGradient>
      <filter id="tc-shadow">
        <feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="var(--text-h)" flood-opacity="0.12"/>
      </filter>
    </defs>

    <!-- Tools row -->
    <text x="180" y="24" text-anchor="middle" fill="var(--text)" font-size="12" font-family="var(--sans)">Specialist tools</text>
    <g filter="url(#tc-shadow)">
      <rect x="40" y="36" width="80" height="40" rx="8" fill="url(#tc-tool)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="80" y="61" text-anchor="middle" fill="var(--text-h)" font-size="12" font-weight="600" font-family="var(--sans)">SWOT</text>
    </g>
    <g filter="url(#tc-shadow)">
      <rect x="140" y="36" width="80" height="40" rx="8" fill="url(#tc-tool)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="180" y="61" text-anchor="middle" fill="var(--text-h)" font-size="12" font-weight="600" font-family="var(--sans)">PESTLE</text>
    </g>
    <g filter="url(#tc-shadow)">
      <rect x="240" y="36" width="80" height="40" rx="8" fill="url(#tc-tool)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="280" y="61" text-anchor="middle" fill="var(--text-h)" font-size="12" font-weight="600" font-family="var(--sans)">Scoring</text>
    </g>

    <!-- arrows tools -> Dashboard (register) -->
    <g stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" opacity="0.5" stroke-dasharray="4 3">
      <line x1="80" y1="78" x2="80" y2="118"/>
      <line x1="180" y1="78" x2="180" y2="118"/>
      <line x1="280" y1="78" x2="280" y2="118"/>
    </g>
    <text x="180" y="108" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="600" font-family="var(--sans)">register</text>

    <!-- Dashboard box -->
    <g filter="url(#tc-shadow)">
      <rect x="40" y="120" width="280" height="152" rx="12" fill="url(#tc-accent)" stroke="var(--accent-border)" stroke-width="1.5"/>
      <text x="180" y="146" text-anchor="middle" fill="var(--text-h)" font-size="15" font-weight="600" font-family="var(--sans)">Dashboard (TCB)</text>
      <line x1="60" y1="158" x2="300" y2="158" stroke="var(--border)" stroke-width="1"/>
      <text x="180" y="178" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">register &amp; map tools</text>
      <text x="180" y="194" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">visualise document flows</text>
      <text x="180" y="210" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">define import templates</text>
    </g>

    <!-- arrow Dashboard -> docPouch -->
    <g stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" opacity="0.5" stroke-dasharray="4 3">
      <line x1="180" y1="274" x2="180" y2="282"/>
      <line x1="180" y1="282" x2="180" y2="282"/>
    </g>

    <!-- docPouch backbone -->
    <g filter="url(#tc-shadow)">
      <rect x="360" y="120" width="170" height="152" rx="12" fill="var(--tc-accent)" stroke="var(--accent)" stroke-width="2"/>
      <text x="445" y="150" text-anchor="middle" fill="var(--text-h)" font-size="15" font-weight="600" font-family="var(--sans)">docPouch</text>
      <text x="445" y="170" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">shared document</text>
      <text x="445" y="186" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">backbone</text>
      <line x1="380" y1="198" x2="510" y2="198" stroke="var(--border)" stroke-width="1"/>
      <text x="445" y="216" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">persistence</text>
      <text x="445" y="232" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">authentication</text>
      <text x="445" y="248" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">access control</text>
    </g>

    <!-- arrows Dashboard <-> docPouch -->
    <g stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" opacity="0.5" stroke-dasharray="4 3">
      <line x1="320" y1="196" x2="360" y2="196"/>
    </g>
    <text x="340" y="190" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="600" font-family="var(--sans)">reads</text>
    <g stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" opacity="0.5" stroke-dasharray="4 3">
      <line x1="360" y1="216" x2="320" y2="216"/>
    </g>
    <text x="340" y="230" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="600" font-family="var(--sans)">writes</text>

    <!-- arrows tools -> docPouch (read/write) -->
    <g stroke="var(--text-h)" stroke-width="1" stroke-linecap="round" opacity="0.3" stroke-dasharray="2 3">
      <line x1="330" y1="56" x2="360" y2="140"/>
    </g>
    <text x="356" y="96" text-anchor="middle" fill="var(--text)" font-size="9" font-family="var(--sans)" opacity="0.6">read / write</text>
  </svg>
</template>