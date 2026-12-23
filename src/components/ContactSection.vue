<script setup>
import { ref } from 'vue'

const email = 'ngyuqi4@gmail.com'
const label = ref('Copy email')

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(email)
    label.value = 'Copied'
    setTimeout(() => (label.value = 'Copy email'), 1800)
  } catch {
    label.value = 'Select the email to copy'
  }
}
</script>

<template>
  <section id="contact" class="sec"><div class="wrap">
    <div class="card ct">
      <h2>Let's work together</h2>
      <p>I'm looking for an internship where I can help a team work better with technology and data.</p>
      <div class="row"><a class="btn dark" :href="`mailto:${email}`">Email me</a><button class="btn" type="button" @click="copyEmail">{{ label }}</button></div>
      <span class="em">{{ email }}</span>
    </div>
  </div></section>
</template>

<style scoped>
.ct{padding:clamp(32px,5vw,64px);text-align:center;background:linear-gradient(135deg,color-mix(in srgb,#7aa2ff 16%,var(--card)),color-mix(in srgb,#8ee0c1 16%,var(--card)))}
.ct h2{font-size:clamp(30px,4.4vw,48px)}
.ct p{color:var(--mute);margin:14px auto 26px;max-width:46ch}
.ct .row{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
.ct .em{display:block;margin-top:18px;font-weight:700;overflow-wrap:anywhere}
</style>
