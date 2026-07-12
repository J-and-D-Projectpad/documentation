<script setup lang="ts">
const links = [
  { href: '#what', label: 'What is it?' },
  { href: '#flexibility', label: 'Flexibility' },
  { href: '#how', label: 'How it works' },
  { href: '#traceability', label: 'Traceability' },
  { href: '#components', label: 'Components' },
  { href: '#example', label: 'Example' },
]
</script>

<template>
  <nav class="navbar">
    <div class="container nav-inner">
      <a href="#top" class="nav-brand">
        <svg class="nav-brand-icon" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="64" height="64" rx="14" fill="var(--accent)"/>
          <g fill="#fff">
            <circle cx="32" cy="32" r="6"/>
            <rect x="14" y="14" width="14" height="14" rx="3"/>
            <rect x="36" y="14" width="14" height="14" rx="3"/>
            <rect x="14" y="36" width="14" height="14" rx="3"/>
            <rect x="36" y="36" width="14" height="14" rx="3"/>
          </g>
          <g stroke="#fff" stroke-width="2" stroke-linecap="round">
            <line x1="28" y1="21" x2="30" y2="28"/>
            <line x1="43" y1="21" x2="34" y2="28"/>
            <line x1="28" y1="43" x2="30" y2="36"/>
            <line x1="43" y1="43" x2="34" y2="36"/>
          </g>
        </svg>
        <span>Toolchain</span>
      </a>
      <ul class="nav-links">
        <li v-for="link in links" :key="link.href">
          <a :href="link.href">{{ link.label }}</a>
        </li>
      </ul>
    </div>
  </nav>
</template>