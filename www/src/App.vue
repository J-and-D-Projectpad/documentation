<script setup lang="ts">
import NavBar from './components/NavBar.vue'
import HeroSection from './components/sections/HeroSection.vue'
import WhatIsAChainSection from './components/sections/WhatIsAChainSection.vue'
import FlexibilitySection from './components/sections/FlexibilitySection.vue'
import HowItWorksSection from './components/sections/HowItWorksSection.vue'
import TraceabilitySection from './components/sections/TraceabilitySection.vue'
import ComponentsSection from './components/sections/ComponentsSection.vue'
import UseCaseSection from './components/sections/UseCaseSection.vue'
import FooterSection from './components/sections/FooterSection.vue'
</script>

<template>
  <NavBar />
  <main>
    <HeroSection />
    <WhatIsAChainSection />
    <FlexibilitySection />
    <HowItWorksSection />
    <TraceabilitySection />
    <ComponentsSection />
    <UseCaseSection />
  </main>
  <FooterSection />
</template>