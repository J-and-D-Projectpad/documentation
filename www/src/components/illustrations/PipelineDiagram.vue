<script setup lang="ts">
</script>

<template>
  <svg viewBox="0 0 760 180" role="img" aria-label="Five-stage pipeline from manifest to registered tool" fill="none" xmlns="http://www.w3.org/2000/svg">
    <title>Tool onboarding pipeline</title>
    <defs>
      <linearGradient id="pd-stage" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.04"/>
      </linearGradient>
      <filter id="pd-shadow">
        <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="var(--text-h)" flood-opacity="0.12"/>
      </filter>
    </defs>

    <!-- stage 1: manifest -->
    <g filter="url(#pd-shadow)">
      <rect x="10" y="50" width="120" height="80" rx="12" fill="url(#pd-stage)" stroke="var(--accent-border)" stroke-width="1.5"/>
      <rect x="34" y="72" width="32" height="22" rx="3" fill="var(--accent)" opacity="0.5"/>
      <text x="70" y="88" fill="var(--text-h)" font-size="12" font-weight="600" font-family="var(--sans)">manifest</text>
      <text x="70" y="104" fill="var(--text)" font-size="11" font-family="var(--sans)">.json</text>
    </g>
    <line x1="130" y1="90" x2="158" y2="90" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 3"/>
    <polyline points="152,84 160,90 152,96" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>

    <!-- stage 2: enter URL -->
    <g filter="url(#pd-shadow)">
      <rect x="160" y="50" width="120" height="80" rx="12" fill="url(#pd-stage)" stroke="var(--accent-border)" stroke-width="1.5"/>
      <rect x="178" y="78" width="84" height="24" rx="6" fill="var(--bg)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="220" y="95" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">https://…</text>
    </g>
    <line x1="280" y1="90" x2="308" y2="90" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 3"/>
    <polyline points="302,84 310,90 302,96" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>

    <!-- stage 3: suggestions -->
    <g filter="url(#pd-shadow)">
      <rect x="310" y="50" width="120" height="80" rx="12" fill="url(#pd-stage)" stroke="var(--accent-border)" stroke-width="1.5"/>
      <circle cx="370" cy="84" r="14" fill="none" stroke="var(--accent)" stroke-width="2"/>
      <line x1="380" y1="94" x2="388" y2="102" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>
      <text x="370" y="118" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">scored matches</text>
    </g>
    <line x1="430" y1="90" x2="458" y2="90" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 3"/>
    <polyline points="452,84 460,90 452,96" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>

    <!-- stage 4: review -->
    <g filter="url(#pd-shadow)">
      <rect x="460" y="50" width="120" height="80" rx="12" fill="url(#pd-stage)" stroke="var(--accent-border)" stroke-width="1.5"/>
      <polyline points="495,84 505,94 525,72" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="520" y="118" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--sans)">admin decides</text>
    </g>
    <line x1="580" y1="90" x2="608" y2="90" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 3"/>
    <polyline points="602,84 610,90 602,96" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>

    <!-- stage 5: tool pool -->
    <g filter="url(#pd-shadow)">
      <rect x="610" y="50" width="140" height="80" rx="12" fill="url(#pd-stage)" stroke="var(--accent-border)" stroke-width="1.5"/>
      <rect x="624" y="66" width="40" height="28" rx="5" fill="var(--text-h)" opacity="0.12"/>
      <rect x="670" y="66" width="40" height="28" rx="5" fill="var(--text-h)" opacity="0.12"/>
      <rect x="624" y="98" width="40" height="28" rx="5" fill="var(--accent)" opacity="0.3"/>
      <rect x="670" y="98" width="40" height="28" rx="5" fill="var(--text-h)" opacity="0.12"/>
      <text x="680" y="118" text-anchor="middle" fill="var(--text)" font-size="10" font-family="var(--sans)"/>
    </g>
  </svg>
</template>