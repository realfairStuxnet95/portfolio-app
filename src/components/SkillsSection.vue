<template>
  <section id="skills" class="skills-section">
    <div class="max-w-6xl mx-auto px-6">
      <div style="text-align:center;margin-bottom:56px;">
        <p class="section-label">WHAT I WORK WITH</p>
        <h2 class="section-heading">Tech Stack &amp; <span style="color:var(--blue);">Skills</span></h2>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <div v-for="group in skillGroups" :key="group.title" class="card p-7">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
            <div class="exp-icon">{{ group.icon }}</div>
            <h3 style="font-size:1rem;font-weight:700;color:#fff;">{{ group.title }}</h3>
          </div>
          <span v-for="tag in group.tags" :key="tag" class="skill-tag">{{ tag }}</span>
        </div>
      </div>

      <!-- Certifications -->
      <div class="card certs-card">
        <div>
          <p class="section-label" style="margin-bottom:4px;">CERTIFICATIONS</p>
          <h3 style="font-size:1rem;font-weight:700;color:#fff;">Professional Credentials</h3>
        </div>
        <div class="certs-list">
          <div v-for="cert in certifications" :key="cert.label" class="cert-item">
            <span style="font-size:1.1rem;">{{ cert.icon }}</span>
            <span style="font-size:0.82rem;color:var(--text);font-weight:500;">{{ cert.label }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { skillGroups, certifications } from '@/data/skills.js'
</script>

<style scoped>
.skills-section { padding: 100px 0; background: var(--dark); }
.certs-card {
  margin-top: 24px; padding: 28px;
  display: flex; flex-wrap: wrap; gap: 24px; align-items: center;
}
.certs-list { flex: 1; display: flex; flex-wrap: wrap; gap: 12px; }
.cert-item {
  display: flex; align-items: center; gap: 8px;
  background: rgba(30,144,255,0.08); border: 1px solid rgba(30,144,255,0.2);
  border-radius: 8px; padding: 8px 16px;
}
</style>
