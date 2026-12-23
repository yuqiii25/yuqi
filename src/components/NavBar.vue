<template>
  <nav aria-label="Main"><div class="in">
    <a class="logo" href="#home">Ng Yu Qi</a>
    <ul><li><a href="#work">Work</a></li><li><a href="#experience">Experience</a></li><li><a href="#about">About</a></li><li><a href="#contact">Contact</a></li></ul>
  </div></nav>
</template>

<style scoped>
nav{position:sticky;top:12px;z-index:10;padding-inline:max(4vw,16px)}
nav .in{max-width:1160px;margin:0 auto;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px 20px;padding:8px 8px 8px 22px;border-radius:12px;background:color-mix(in srgb,var(--card) 85%,transparent);backdrop-filter:blur(14px);box-shadow:var(--sh)}
nav .logo{font-weight:800;font-size:16px;letter-spacing:-.02em}
nav ul{display:flex;flex-wrap:wrap;gap:2px;list-style:none;margin:0;padding:0}
nav ul a{display:inline-block;padding:9px 14px;border-radius:8px;font-size:14.5px;font-weight:600;color:var(--mute)}
nav ul a:hover{background:var(--bg);color:var(--ink)}
</style>
