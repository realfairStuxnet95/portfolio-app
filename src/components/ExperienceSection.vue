<template>
  <section id="experience" class="experience-section">
    <div class="max-w-6xl mx-auto px-6">
      <div style="text-align:center;margin-bottom:56px;">
        <p class="section-label">CAREER JOURNEY</p>
        <h2 class="section-heading">Professional <span style="color:var(--blue);">Experience</span></h2>
      </div>

      <div class="timeline-wrap">
        <div
          v-for="(job, index) in experiences"
          :key="job.company"
          class="timeline-row"
        >
          <!-- Dot + line -->
          <div class="timeline-track">
            <div class="timeline-dot"></div>
            <div v-if="index < experiences.length - 1" class="timeline-line" style="flex:1;margin-top:8px;"></div>
          </div>

          <!-- Card -->
          <div class="card p-6" style="flex:1;margin-bottom:20px;">
            <div class="job-header">
              <div>
                <h3 style="font-size:1.05rem;font-weight:700;color:#fff;">{{ job.role }}</h3>
                <p style="font-size:0.85rem;color:var(--blue);font-weight:500;margin-top:2px;">{{ job.company }}</p>
              </div>
              <span class="proj-badge">{{ job.period }}</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              <div v-for="bullet in job.bullets" :key="bullet" class="bullet-row">
                <span style="color:var(--blue);flex-shrink:0;">→</span>
                <span>{{ bullet }}</span>
              </div>
            </div>
            <div style="margin-top:12px;">
              <span v-for="tag in job.tags" :key="tag" class="skill-tag">{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { experiences } from '@/data/experience.js'
</script>

<style scoped>
.experience-section { padding: 100px 0; background: var(--dark2); }
.timeline-wrap { max-width: 780px; margin: 0 auto; display: flex; flex-direction: column; }
.timeline-row  { display: flex; gap: 20px; }
.timeline-track { display: flex; flex-direction: column; align-items: center; }
.job-header {
  display: flex; justify-content: space-between;
  align-items: flex-start; flex-wrap: wrap; gap: 8px; margin-bottom: 12px;
}
.bullet-row {
  display: flex; gap: 8px; font-size: 0.82rem; color: var(--muted);
}
</style>
