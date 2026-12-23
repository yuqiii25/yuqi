<script setup>
defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <a class="card pc" :href="`#${project.id}`" :style="{ '--pc': project.c }">
    <div class="im"><img :src="project.cover" :alt="`${project.t} cover`" loading="lazy"></div>
    <div class="tx">
      <span class="chip">{{ project.m }}</span>
      <h3>{{ project.t }}</h3>
      <p>{{ project.sum }}</p>
      <span class="go">View project <b>→</b></span>
    </div>
  </a>
</template>

<style scoped>
.pc{display:block;padding:14px;transition:transform .3s,box-shadow .3s}
.pc:hover{transform:translateY(-6px)}
.pc .im{border-radius:10px;padding:clamp(16px,2.4vw,28px);background:color-mix(in srgb,var(--pc) 14%,var(--tint))}
.pc .im img{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:6px;box-shadow:0 10px 24px -12px #0005;transition:transform .4s}
.pc:hover .im img{transform:scale(1.02)}
.pc .tx{padding:18px 10px 8px}
.pc h3{font-size:clamp(21px,2.2vw,25px);margin:12px 0 8px}
.pc p{color:var(--mute);margin:0 0 14px;font-size:15.5px}
.pc .go{font-weight:700;font-size:15px}
.pc .go b{display:inline-block;transition:transform .25s}
.pc:hover .go b{transform:translateX(4px)}
</style>
