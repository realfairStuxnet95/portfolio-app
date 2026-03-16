<template>
  <section id="projects" class="projects-section">
    <div class="max-w-6xl mx-auto px-6">
      <div style="text-align:center;margin-bottom:16px;">
        <p class="section-label">WHAT I'VE BUILT</p>
        <h2 class="section-heading">Key <span style="color:var(--blue);">Projects</span></h2>
      </div>
      <p style="text-align:center;color:var(--muted);font-size:0.85rem;margin-bottom:48px;">
        Click any card to see full details
      </p>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="project in projects"
          :key="project.key"
          class="card proj-card p-6"
          @click="$emit('open-modal', project)"
        >
          <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <div style="font-size:2rem;">{{ project.emoji }}</div>
            <span class="proj-badge">{{ project.badge }}</span>
          </div>
          <div>
            <h3 style="font-size:1rem;font-weight:700;color:#fff;margin-bottom:6px;">
              {{ project.shortTitle }}
            </h3>
            <p style="font-size:0.8rem;color:var(--muted);line-height:1.65;">
              {{ project.shortDesc }}
            </p>
          </div>
          <div style="margin-top:auto;padding-top:8px;">
            <span v-for="tag in project.tags.slice(0, 3)" :key="tag" class="skill-tag">{{ tag }}</span>
          </div>
          <div class="proj-card-hint">
            <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/>
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35"/>
            </svg>
            View details
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { projects } from '@/data/projects.js'

defineEmits(['open-modal'])
</script>

<style scoped>
.projects-section { padding: 100px 0; background: var(--dark); }
</style>
