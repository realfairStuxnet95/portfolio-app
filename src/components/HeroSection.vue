<template>
  <section id="home" class="hero-bg hero-grid min-h-screen flex items-center pt-16">
    <div class="max-w-6xl mx-auto px-6 py-24 w-full">
      <div class="max-w-3xl">

        <div class="glow-badge fade-up" style="margin-bottom:2rem;">
          <span class="glow-dot"></span>
          Available for new opportunities
        </div>

        <h1 class="fade-up delay-1" style="font-size:clamp(2.6rem,6vw,5rem);font-weight:900;line-height:1.05;color:#fff;margin-bottom:10px;">
          Samuel<br/>
          <span style="color:var(--blue);">Manikiza</span> Sugira
        </h1>

        <p class="fade-up delay-2" style="font-size:clamp(0.95rem,2vw,1.25rem);color:var(--muted);font-weight:500;letter-spacing:0.08em;margin-bottom:20px;">
          Senior Software Engineer &nbsp;·&nbsp; Kigali, Rwanda
        </p>

        <p class="fade-up delay-3" style="font-size:1rem;line-height:1.8;color:#8eaac6;max-width:560px;margin-bottom:40px;">
          8+ years building scalable fintech, enterprise &amp; digital platforms.
          Specialized in backend architecture, cloud infrastructure &amp; full-stack systems
          processing <strong style="color:var(--text);">billions of RWF</strong> in financial transactions.
        </p>

        <div class="fade-up delay-4" style="display:flex;flex-wrap:wrap;gap:14px;">
          <a href="assets/docs/Samuel-CV.pdf" class="btn-primary" target="_blank">
            View My Resume
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </a>
          <a href="#contact" class="btn-outline">Get In Touch</a>
        </div>

        <!-- Stats row -->
        <div class="fade-up delay-5 stats-row">
          <div v-for="stat in stats" :key="stat.label" class="stat-item">
            <div class="stat-num">{{ stat.value }}</div>
            <div style="font-size:0.8rem;color:var(--muted);margin-top:5px;">{{ stat.label }}</div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
const stats = [
  { value: '8+',   label: 'Years Experience' },
  { value: '10K+', label: 'Users Served' },
  { value: '1B+',  label: 'RWF Processed' },
  { value: '6+',   label: 'Major Projects' },
]
</script>

<style scoped>
.stats-row {
  display: flex; flex-wrap: wrap; gap: 40px;
  margin-top: 56px; padding-top: 40px;
  border-top: 1px solid var(--border);
}
</style>
