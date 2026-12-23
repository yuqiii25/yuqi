<template>
  <section id="about" class="sec"><div class="wrap">
    <span class="sh">About</span>
    <div class="ab">
      <div class="card">
        <h2>A bit about me</h2>
        <p>I'm in my first year of Information Systems at SMU, after three years in Business &amp; Financial Technology at Nanyang Polytechnic. I care as much about why a process exists as about the system that supports it.</p>
        <p>I enjoy talking to the people involved, finding where things get stuck, and building or designing something that makes their day easier. Outside class, I've done community service in Hainan, China, and led a virtual exchange with students in Beijing.</p>
        <div class="facts"><div><strong>Oracle</strong><span>6-month internship</span></div><div><strong>Director's List</strong><span>NYP, twice</span></div><div><strong>4 projects</strong><span>Web, UX, process, data</span></div></div>
      </div>
      <div class="card sk">
        <div><h3>Technical</h3><ul class="chips"><li>Python</li><li>HTML, CSS, JS</li><li>Vue.js</li><li>MySQL</li><li>Oracle APEX</li></ul></div>
        <div><h3>Business and data</h3><ul class="chips"><li>BPMN</li><li>Process simulation</li><li>Excel &amp; Solver</li><li>Forecasting</li><li>Tableau</li></ul></div>
        <div><h3>Design</h3><ul class="chips"><li>User research</li><li>Wireframing</li><li>Prototyping</li><li>A/B testing</li></ul></div>
        <div><h3>Ways of working</h3><ul class="chips"><li>Teamwork</li><li>Project management</li><li>Problem-solving</li></ul></div>
      </div>
    </div>
  </div></section>
</template>

<style scoped>
.ab{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:clamp(16px,2.4vw,28px)}
.ab .card{padding:clamp(24px,3.6vw,44px)}
.ab h2{margin-bottom:16px}
.ab p{color:var(--mute)}
.facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:22px}
.facts div{background:var(--bg);border-radius:10px;padding:14px 16px}
.facts strong{display:block;font-size:18px;font-weight:800;letter-spacing:-.02em}
.facts span{font-size:13.5px;color:var(--mute)}
.sk h3{font-size:15px;margin:0 0 10px}
.sk>div+div{margin-top:20px}
@media(max-width:820px){.ab{grid-template-columns:1fr}}
@media(max-width:480px){.facts{grid-template-columns:1fr}}
</style>
