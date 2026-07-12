<script setup lang="ts">
</script>

<template>
  <svg viewBox="0 0 480 260" role="img" aria-label="Role review picker showing four decision modes: Suggested, Existing, New, Unassigned" fill="none" xmlns="http://www.w3.org/2000/svg">
    <title>Four decision modes for role-to-structure mapping</title>
    <defs>
      <linearGradient id="fm-rec" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.1"/>
      </linearGradient>
      <linearGradient id="fm-plain" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--text-h)" stop-opacity="0.08"/>
        <stop offset="100%" stop-color="var(--text-h)" stop-opacity="0.02"/>
      </linearGradient>
      <filter id="fm-shadow">
        <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="var(--text-h)" flood-opacity="0.12"/>
      </filter>
    </defs>

    <!-- label -->
    <text x="240" y="26" text-anchor="middle" fill="var(--text)" font-size="14" font-family="var(--sans)">Map role "criterion" to a data structure</text>

    <!-- Suggested (recommended) -->
    <g filter="url(#fm-shadow)">
      <rect x="30" y="50" width="190" height="80" rx="12" fill="url(#fm-rec)" stroke="var(--accent)" stroke-width="2"/>
      <g transform="translate(180,60)">
        <rect x="-30" y="0" width="32" height="18" rx="9" fill="var(--accent)"/>
        <text x="-14" y="13" text-anchor="middle" fill="#fff" font-size="11" font-weight="700" font-family="var(--sans)">recommended</text>
      </g>
      <circle cx="58" cy="100" r="14" fill="var(--accent)" opacity="0.85"/>
      <polyline points="52,100 57,105 65,95" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="84" y="96" fill="var(--text-h)" font-size="15" font-weight="600" font-family="var(--sans)">Suggested</text>
      <text x="84" y="114" fill="var(--text)" font-size="12" font-family="var(--sans)">best-matching structure</text>
    </g>

    <!-- Existing -->
    <g filter="url(#fm-shadow)">
      <rect x="260" y="50" width="190" height="80" rx="12" fill="url(#fm-plain)" stroke="var(--border)" stroke-width="1.5"/>
      <circle cx="288" cy="100" r="14" fill="var(--text-h)" opacity="0.15"/>
      <line x1="282" y1="100" x2="294" y2="100" stroke="var(--text-h)" stroke-width="2.5" stroke-linecap="round"/>
      <text x="314" y="96" fill="var(--text-h)" font-size="15" font-weight="600" font-family="var(--sans)">Existing</text>
      <text x="314" y="114" fill="var(--text)" font-size="12" font-family="var(--sans)">pick from a dropdown</text>
    </g>

    <!-- New -->
    <g filter="url(#fm-shadow)">
      <rect x="30" y="150" width="190" height="80" rx="12" fill="url(#fm-plain)" stroke="var(--border)" stroke-width="1.5"/>
      <circle cx="58" cy="200" r="14" fill="var(--text-h)" opacity="0.15"/>
      <line x1="58" y1="194" x2="58" y2="206" stroke="var(--text-h)" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="52" y1="200" x2="64" y2="200" stroke="var(--text-h)" stroke-width="2.5" stroke-linecap="round"/>
      <text x="84" y="196" fill="var(--text-h)" font-size="15" font-weight="600" font-family="var(--sans)">New</text>
      <text x="84" y="214" fill="var(--text)" font-size="12" font-family="var(--sans)">create a new structure</text>
    </g>

    <!-- Unassigned -->
    <g filter="url(#fm-shadow)">
      <rect x="260" y="150" width="190" height="80" rx="12" fill="url(#fm-plain)" stroke="var(--border)" stroke-width="1.5"/>
      <circle cx="288" cy="200" r="14" fill="none" stroke="var(--text-h)" stroke-width="2" opacity="0.3"/>
      <line x1="282" y1="200" x2="294" y2="200" stroke="var(--text-h)" stroke-width="2.5" stroke-linecap="round" opacity="0.5"/>
      <text x="314" y="196" fill="var(--text-h)" font-size="15" font-weight="600" font-family="var(--sans)">Unassigned</text>
      <text x="314" y="214" fill="var(--text)" font-size="12" font-family="var(--sans)">decide later</text>
    </g>
  </svg>
</template>