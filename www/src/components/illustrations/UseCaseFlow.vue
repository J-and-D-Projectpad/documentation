<script setup lang="ts">
</script>

<template>
  <svg viewBox="0 0 760 180" role="img" aria-label="Worked example: PESTLE to SWOT to Criteria to Scoring to Recommendation, each step with a source tag" fill="none" xmlns="http://www.w3.org/2000/svg">
    <title>Strategic options assessment worked example</title>
    <defs>
      <linearGradient id="uc-tool" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--text-h)" stop-opacity="0.1"/>
        <stop offset="100%" stop-color="var(--text-h)" stop-opacity="0.02"/>
      </linearGradient>
      <linearGradient id="uc-doc" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.2"/>
        <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.06"/>
      </linearGradient>
      <filter id="uc-shadow">
        <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="var(--text-h)" flood-opacity="0.12"/>
      </filter>
    </defs>

    <!-- panel 1 -->
    <g filter="url(#uc-shadow)">
      <rect x="10" y="36" width="130" height="108" rx="12" fill="url(#uc-tool)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="75" y="60" text-anchor="middle" fill="var(--text-h)" font-size="13" font-weight="600" font-family="var(--sans)">PESTLE</text>
      <rect x="22" y="76" width="96" height="34" rx="6" fill="url(#uc-doc)" stroke="var(--accent-border)" stroke-width="1"/>
      <text x="70" y="93" text-anchor="middle" fill="var(--text-h)" font-size="10" font-family="var(--sans)">env. analysis</text>
      <text x="70" y="128" text-anchor="middle" fill="var(--accent)" font-size="9" font-weight="600" font-family="var(--sans)">sourceDocs: none</text>
    </g>
    <line x1="140" y1="90" x2="166" y2="90" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 3"/>
    <polyline points="160,84 168,90 160,96" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>

    <!-- panel 2: SWOT partial import -->
    <g filter="url(#uc-shadow)">
      <rect x="168" y="36" width="130" height="108" rx="12" fill="url(#uc-tool)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="233" y="60" text-anchor="middle" fill="var(--text-h)" font-size="13" font-weight="600" font-family="var(--sans)">SWOT</text>
      <rect x="180" y="76" width="106" height="34" rx="6" fill="url(#uc-doc)" stroke="var(--accent-border)" stroke-width="1"/>
      <text x="233" y="93" text-anchor="middle" fill="var(--text-h)" font-size="10" font-family="var(--sans)">labels only</text>
      <text x="233" y="128" text-anchor="middle" fill="var(--accent)" font-size="9" font-weight="600" font-family="var(--sans)">sourceDocs: PESTLE</text>
    </g>
    <line x1="298" y1="90" x2="324" y2="90" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 3"/>
    <polyline points="318,84 326,90 318,96" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>

    <!-- panel 3: Criteria -->
    <g filter="url(#uc-shadow)">
      <rect x="326" y="36" width="130" height="108" rx="12" fill="url(--uc-tool)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="391" y="60" text-anchor="middle" fill="var(--text-h)" font-size="13" font-weight="600" font-family="var(--sans)">Criteria</text>
      <rect x="338" y="76" width="106" height="34" rx="6" fill="url(#uc-doc)" stroke="var(--accent-border)" stroke-width="1"/>
      <text x="391" y="93" text-anchor="middle" fill="var(--text-h)" font-size="10" font-family="var(--sans)">criteria + weights</text>
      <text x="391" y="128" text-anchor="middle" fill="var(--accent)" font-size="9" font-weight="600" font-family="var(--sans)">sourceDocs: none</text>
    </g>
    <line x1="456" y1="90" x2="482" y2="90" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 3"/>
    <polyline points="476,84 484,90 476,96" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>

    <!-- panel 4: Scoring -->
    <g filter="url(#uc-shadow)">
      <rect x="484" y="36" width="130" height="108" rx="12" fill="url(--uc-tool)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="549" y="60" text-anchor="middle" fill="var(--text-h)" font-size="13" font-weight="600" font-family="var(--sans)">Scoring</text>
      <rect x="496" y="76" width="106" height="34" rx="6" fill="url(#uc-doc)" stroke="var(--accent-border)" stroke-width="1"/>
      <text x="549" y="93" text-anchor="middle" fill="var(--text-h)" font-size="10" font-family="var(--sans)">scores</text>
      <text x="549" y="128" text-anchor="middle" fill="var(--accent)" font-size="9" font-weight="600" font-family="var(--sans)">sourceDocs: both</text>
    </g>
    <line x1="614" y1="90" x2="640" y2="90" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 3"/>
    <polyline points="634,84 642,90 634,96" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>

    <!-- panel 5: Recommendation -->
    <g filter="url(#uc-shadow)">
      <rect x="642" y="36" width="112" height="108" rx="12" fill="url(--uc-doc)" stroke="var(--accent)" stroke-width="2"/>
      <text x="698" y="60" text-anchor="middle" fill="var(--text-h)" font-size="13" font-weight="600" font-family="var(--sans)">Recommend.</text>
      <rect x="654" y="76" width="88" height="34" rx="6" fill="var(--bg)" stroke="var(--accent-border)" stroke-width="1" opacity="0.7"/>
      <text x="698" y="93" text-anchor="middle" fill="var(--text-h)" font-size="10" font-family="var(--sans)">final report</text>
      <text x="698" y="128" text-anchor="middle" fill="var(--accent)" font-size="9" font-weight="600" font-family="var(--sans)">fully traced</text>
    </g>
  </svg>
</template>