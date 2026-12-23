<template>
  <section id="experience" class="sec"><div class="wrap">
    <span class="sh">Experience</span>
    <div class="card exp">
      <div><span class="logo-o">O</span><h2>Oracle Singapore</h2><div class="meta">Services Delivery Support Intern<br>Sep 2024 – Feb 2025</div></div>
      <div>
        <h3>Led the build of an internal approval system</h3>
        <p class="mute">The team tracked delivery cost approvals over email, which made requests easy to lose and hard to follow up. As project manager, I worked with a teammate to move the process into a system built on Oracle APEX.</p>
        <ul class="ticks">
          <li>Gathered requirements and wrote the Project Initiation Document</li>
          <li>Designed the workflow, wireframes and database, with checks and a full change history</li>
          <li>Automated PDF data extraction and pre-filled approval emails</li>
          <li>Set up access by country for Singapore and Malaysia, and wrote the user guides</li>
        </ul>
      </div>
    </div>
  </div></section>
</template>

<style scoped>
.exp{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);gap:clamp(24px,4vw,56px);padding:clamp(24px,4vw,48px)}
.logo-o{display:inline-flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:10px;background:#c74634;color:#fff;font-weight:800;font-size:22px;margin-bottom:18px}
.exp .meta{color:var(--mute);margin-top:8px}
.exp h3{font-size:clamp(20px,2vw,24px);margin-bottom:12px}
.ticks{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:10px}
.ticks li{position:relative;padding-left:32px}
.ticks li::before{content:"";position:absolute;left:0;top:.2em;width:20px;height:20px;border-radius:50%;background:#c7463422}
.ticks li::after{content:"";position:absolute;left:7px;top:.5em;width:5px;height:9px;border:solid #c74634;border-width:0 2px 2px 0;transform:rotate(45deg)}
@media(max-width:760px){.exp{grid-template-columns:1fr}}
</style>
