<script setup>
import { ref } from 'vue'
import ImageLightbox from './ImageLightbox.vue'

defineProps({
  project: { type: Object, required: true },
  previous: { type: Object, required: true },
  next: { type: Object, required: true }
})

const lightbox = ref(null)
</script>

<template>
  <div class="wrap" :style="{ '--pc': project.c }">
    <header class="ph">
      <div>
        <a class="back" href="#work">← All projects</a><br>
        <span class="chip">{{ project.m }}</span>
        <h1>{{ project.t }}</h1>
        <p class="lead">{{ project.sum }}</p>
        <div class="meta"><span>{{ project.team }}</span><span>{{ project.role }}</span></div>
      </div>
      <button class="cover" type="button" @click="lightbox.open(project.cover, project.t)">
        <img :src="project.cover" :alt="`${project.t} title slide`">
      </button>
    </header>

    <div class="stats">
      <div v-for="[value, label] in project.stats" :key="value" class="card">
        <strong>{{ value }}</strong><span>{{ label }}</span>
      </div>
    </div>

    <div class="cols">
      <div class="card">
        <h2>The problem</h2>
        <p class="mute">{{ project.prob }}</p>
        <h2 class="gap">What we did</h2>
        <ol class="steps"><li v-for="item in project.did" :key="item">{{ item }}</li></ol>
      </div>
      <div class="stack">
        <div class="card">
          <h2>What I learned</h2>
          <ul class="lrn"><li v-for="item in project.learn" :key="item">{{ item }}</li></ul>
        </div>
        <div class="card">
          <h2>Tools</h2>
          <ul class="chips"><li v-for="tool in project.tools" :key="tool">{{ tool }}</li></ul>
          <template v-if="project.links.length">
            <h2 class="links">Links</h2>
            <div class="lk">
              <a v-for="[text, url] in project.links" :key="url" class="btn" :href="url" target="_blank" rel="noopener">{{ text }} ↗</a>
            </div>
          </template>
        </div>
      </div>
    </div>

    <div class="gal">
      <span class="sh">Gallery</span>
      <h2>A look inside</h2>
      <div class="gl">
        <figure v-for="[src, caption] in project.gal" :key="src">
          <button type="button" @click="lightbox.open(src, caption)">
            <img :src="src" :alt="caption" loading="lazy">
          </button>
          <figcaption>{{ caption }}</figcaption>
        </figure>
      </div>
    </div>

    <div class="next">
      <a class="card" :href="`#${previous.id}`"><span>← Previous</span><b>{{ previous.t }}</b></a>
      <a class="card right" :href="`#${next.id}`"><span>Next →</span><b>{{ next.t }}</b></a>
    </div>

    <ImageLightbox ref="lightbox" />
  </div>
</template>

<style scoped>
.ph{border-radius:14px;margin-top:clamp(24px,4vw,40px);padding:clamp(24px,4vw,52px);background:color-mix(in srgb,var(--pc) 13%,var(--tint));display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:clamp(24px,4vw,52px);align-items:center}
.back{display:inline-flex;align-items:center;gap:8px;font-weight:700;font-size:14.5px;margin-bottom:22px;padding:8px 16px 8px 12px;border-radius:8px;background:var(--card);box-shadow:var(--sh)}
.ph h1{font-size:clamp(32px,4.6vw,54px);margin:14px 0 16px}
.ph .lead{color:var(--mute);font-size:clamp(16.5px,1.6vw,18px)}
.ph .meta{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
.ph .meta span{background:var(--card);border-radius:6px;padding:6px 14px;font-size:14px;font-weight:600}
.cover{border:0;padding:0;background:none;cursor:zoom-in;display:block;width:100%}
.cover img{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px;box-shadow:0 24px 48px -20px #0006;border:6px solid var(--card)}
.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(12px,2vw,20px);margin-top:clamp(16px,2.4vw,24px)}
.stats .card{padding:22px 24px;border-radius:12px}
.stats strong{display:block;font-size:clamp(24px,2.8vw,32px);font-weight:800;letter-spacing:-.03em;line-height:1.15;color:color-mix(in srgb,var(--pc) 75%,var(--ink))}
.stats span{color:var(--mute);font-size:14.5px}
.cols{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:clamp(12px,2vw,20px);margin-top:clamp(12px,2vw,20px)}
.cols .card{padding:clamp(22px,3.4vw,40px)}
.cols h2{font-size:clamp(20px,2vw,24px);margin-bottom:12px}
.cols .stack{display:grid;gap:clamp(12px,2vw,20px);align-content:start}
.steps{list-style:none;margin:0;padding:0;counter-reset:s;display:grid;gap:14px}
.steps li{counter-increment:s;display:grid;grid-template-columns:30px 1fr;gap:12px}
.steps li::before{content:counter(s);width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:13px;font-weight:800;background:color-mix(in srgb,var(--pc) 14%,var(--tint));color:color-mix(in srgb,var(--pc) 80%,var(--ink))}
.lrn{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.lrn li{padding-left:18px;position:relative}
.lrn li::before{content:"";position:absolute;left:0;top:.65em;width:7px;height:7px;border-radius:50%;background:var(--pc)}
.lk{display:flex;flex-wrap:wrap;gap:10px;margin-top:4px}
.gal{margin-top:clamp(36px,5vw,60px)}
.gl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(14px,2vw,22px)}
.gl figure{margin:0;padding:12px;border-radius:12px;background:var(--card);box-shadow:var(--sh);transition:transform .3s}
.gl figure:hover{transform:translateY(-4px)}
.gl button{border:0;padding:0;background:none;cursor:zoom-in;display:block;width:100%}
.gl img{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:8px}
.gl figcaption{font-size:14.5px;font-weight:600;padding:12px 6px 4px}
.next{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(12px,2vw,20px);margin-top:clamp(36px,5vw,60px)}
.next a{padding:22px 26px;border-radius:12px;transition:transform .3s}
.next a:hover{transform:translateY(-4px)}
.next span{display:block;font-size:13.5px;color:var(--mute);font-weight:700}
.next b{font-size:clamp(17px,1.8vw,20px);font-weight:800;letter-spacing:-.02em}
@media(max-width:820px){.ph,.cols{grid-template-columns:1fr}}
@media(max-width:640px){.stats,.gl,.next{grid-template-columns:1fr}}
.cols h2.gap{margin-top:28px}
.cols h2.links{margin-top:24px}
.gal h2{margin-bottom:22px}
.next a.right{text-align:right}
.cols { grid-template-columns: minmax(0, 1fr); }
.cols .stack {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-content: stretch;
}
@media (max-width: 820px) {
  .cols .stack { grid-template-columns: minmax(0, 1fr); }
}
</style>
