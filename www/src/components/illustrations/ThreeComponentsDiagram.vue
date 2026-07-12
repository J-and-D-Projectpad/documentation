<script setup lang="ts">
</script>

<template>
  <svg viewBox="0 0 560 320" role="img" aria-label="Three components: Tools at top, ToolManager registering them, docPouch as backbone, Dashboard visualising flows" fill="none" xmlns="http://www.w3.org/2000/svg">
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
    <text x="120" y="24" text-anchor="middle" fill="var(--text)" font-size="12" font-family="var(--sans)">Specialist tools</text>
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

    <!-- arrows tools -> TTM (register) -->
    <g stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" opacity="0.5" stroke-dasharray="4 3">
      <line x1="80" y1="78" x2="80" y2="118"/>
      <line x1="180" y1="78" x2="180" y2="118"/>
      <line x1="280" y1="78" x2="280" y2="118"/>
    </g>
    <text x="180" y="108" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="600" font-family="var(--sans)">register</text>

    <!-- TTM box -->
    <g filter="url(#tc-shadow)">
      <rect x="40" y="120" width="280" height="56" rx="12" fill="url(#tc-accent)" stroke="var(--accent-border)" stroke-width="1.5"/>
      <text x="180" y="146" text-anchor="middle" fill="var(--text-h)" font-size="15" font-weight="600" font-family="var(--sans)">ToolManager (TTM)</text>
      <text x="180" y="164" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">registry &amp; role mapping</text>
    </g>

    <!-- arrow TTM -> docPouch -->
    <g stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" opacity="0.5" stroke-dasharray="4 3">
      <line x1="180" y1="178" x2="180" y2="214"/>
    </g>
    <text x="186" y="202" fill="var(--accent)" font-size="10" font-weight="600" font-family="var(--sans)">writes</text>

    <!-- docPouch backbone -->
    <g filter="url(#tc-shadow)">
      <rect x="40" y="216" width="280" height="56" rx="12" fill="var(--tc-accent)" stroke="var(--accent)" stroke-width="2"/>
      <text x="180" y="242" text-anchor="middle" fill="var(--text-h)" font-size="15" font-weight="600" font-family="var(--sans)">docPouch</text>
      <text x="180" y="260" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">shared document backbone</text>
    </g>

    <!-- Dashboard box (right) -->
    <g filter="url(#tc-shadow)">
      <rect x="360" y="120" width="170" height="152" rx="12" fill="url(#tc-tool)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="445" y="150" text-anchor="middle" fill="var(--text-h)" font-size="14" font-weight="600" font-family="var(--sans)">Dashboard</text>
      <text x="445" y="170" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">(TCB)</text>
      <line x1="380" y1="184" x2="510" y2="184" stroke="var(--border)" stroke-width="1"/>
      <text x="445" y="202" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">visualise</text>
      <text x="445" y="218" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">document flows</text>
      <text x="445" y="234" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">define imports</text>
    </g>

    <!-- arrow docPouch <-> Dashboard -->
    <g stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" opacity="0.5" stroke-dasharray="4 3">
      <line x1="320" y1="244" x2="360" y2="200"/>
    </g>
    <text x="345" y="218" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="600" font-family="var(--sans)">reads</text>
  </svg>
</template>