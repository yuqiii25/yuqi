<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import WorkSection from './components/WorkSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import AboutSection from './components/AboutSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import ProjectPage from './components/ProjectPage.vue'
import { projects } from './data/projects.js'

// Simple hash routing: #<project id> opens that project, anything else is the home page
const hash = ref(location.hash.slice(1))
const index = computed(() => projects.findIndex((p) => p.id === hash.value))
const project = computed(() => projects[index.value])
const neighbour = (step) => projects[(index.value + step + projects.length) % projects.length]

const onHashChange = () => (hash.value = location.hash.slice(1))

async function scrollToHash() {
  await nextTick()
  const section = !project.value && document.getElementById(hash.value)
  if (section) section.scrollIntoView()
  else window.scrollTo(0, 0)
}

watch(project, (now, before) => {
  document.title = now ? `${now.t} | Ng Yu Qi` : 'Ng Yu Qi Portfolio'
  if (now || before) scrollToHash()
}, { immediate: true })

onMounted(() => {
  addEventListener('hashchange', onHashChange)
  if (hash.value) scrollToHash()
})
onUnmounted(() => removeEventListener('hashchange', onHashChange))
</script>

<template>
  <NavBar />
  <ProjectPage
    v-if="project"
    :key="project.id"
    :project="project"
    :previous="neighbour(-1)"
    :next="neighbour(1)"
  />
  <div v-else id="home">
    <HeroSection />
    <WorkSection />
    <ExperienceSection />
    <AboutSection />
  </div>
  <ContactSection />
  <SiteFooter />
</template>
