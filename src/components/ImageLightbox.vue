<script setup>
import { ref } from 'vue'

const dialog = ref(null)
const image = ref({ src: '', caption: '' })

function open(src, caption) {
  image.value = { src, caption }
  dialog.value.showModal()
}

defineExpose({ open })
</script>

<template>
  <dialog ref="dialog" @click.self="dialog.close()">
    <button class="btn x" type="button" @click="dialog.close()">Close</button>
    <img :src="image.src || null" :alt="image.caption">
    <p>{{ image.caption }}</p>
  </dialog>
</template>

<style scoped>
dialog{border:0;padding:56px 0 0;overflow:visible;background:transparent;max-width:min(1200px,94vw);width:100%}
dialog::backdrop{background:#0f1116dd;backdrop-filter:blur(6px)}
dialog img{width:100%;border-radius:10px}
dialog p{color:#fff;margin:12px 0 0;text-align:center;max-width:none}
dialog .x{position:absolute;top:0;right:0}
</style>
