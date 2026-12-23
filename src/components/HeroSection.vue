<template>
  <header class="hero"><div class="wrap">
    <div>
      <span class="pill"><i></i>Open to internships</span>
      <h1>Hi, I'm Yu Qi. <span>I turn messy processes into simple systems.</span></h1>
      <p>Information Systems student at Singapore Management University, with a business and FinTech background and a 6-month internship at Oracle.</p>
      <div class="ctas"><a class="btn dark" href="#work">See my work</a><a class="btn" href="#contact">Contact me</a></div>
    </div>
    <div class="fan" aria-hidden="true"><img src="img/idp1.jpg" alt=""><img src="img/mda1.jpg" alt=""><img src="img/kl1.jpg" alt=""></div>
  </div></header>
</template>

<style scoped>
.hero .wrap{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:clamp(28px,4vw,56px);align-items:center;padding-block:clamp(48px,8vw,104px) clamp(24px,4vw,48px)}
.hero .pill i{width:8px;height:8px;border-radius:50%;background:#22b573;box-shadow:0 0 0 4px #22b57333}
.hero h1{font-size:clamp(38px,5.4vw,62px);margin:22px 0 20px}
.hero h1 span{color:var(--mute)}
.hero p{font-size:clamp(17px,1.6vw,18.5px);color:var(--mute);max-width:46ch}
.hero .ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.fan{position:relative;aspect-ratio:1/.86}
.fan img{position:absolute;width:74%;aspect-ratio:16/9;object-fit:cover;border-radius:10px;box-shadow:var(--sh);border:6px solid var(--card);transition:transform .4s}
.fan img:nth-child(1){left:0;top:4%;transform:rotate(-6deg)}
.fan img:nth-child(2){right:0;top:20%;transform:rotate(5deg)}
.fan img:nth-child(3){left:10%;bottom:2%;transform:rotate(-2deg)}
.fan:hover img:nth-child(1){transform:rotate(-8deg) translateY(-6px)}
.fan:hover img:nth-child(2){transform:rotate(7deg) translateY(-6px)}
@media(max-width:820px){.hero .wrap{grid-template-columns:1fr}.fan{max-width:520px;width:100%}}
</style>
