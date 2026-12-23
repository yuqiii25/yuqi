<script setup>
import ProjectCard from './ProjectCard.vue'
import { projects } from '../data/projects.js'
</script>

<template>
  <section id="work" class="sec">
    <div class="wrap">
      <span class="sh">Selected work</span>
      <h2>Projects from SMU</h2>
      <div class="grid">
        <ProjectCard v-for="project in projects" :key="project.id" :project="project" />
      </div>
    </div>
  </section>
</template>

<style scoped>
h2{margin-bottom:28px}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(16px,2.4vw,28px)}
@media(max-width:720px){.grid{grid-template-columns:1fr}}
</style>
