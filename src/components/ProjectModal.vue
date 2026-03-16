<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="project" class="modal-overlay" @click.self="$emit('close')">
        <div class="modal-box">

          <!-- Preview banner -->
          <div class="modal-preview">{{ project.emoji }}</div>

          <!-- Content -->
          <div style="padding:28px 28px 32px;">
            <!-- Header -->
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:16px;">
              <div>
                <span class="proj-badge" style="margin-bottom:10px;display:inline-block;">{{ project.badge }}</span>
                <h3 style="font-size:1.3rem;font-weight:800;color:#fff;line-height:1.25;">{{ project.title }}</h3>
              </div>
              <button class="close-btn" @click="$emit('close')" aria-label="Close">
                <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>

            <!-- Description -->
            <p style="font-size:0.9rem;color:var(--muted);line-height:1.8;margin-bottom:20px;">
              {{ project.description }}
            </p>

            <!-- Stats -->
            <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:20px;">
              <div v-for="stat in project.stats" :key="stat.label" class="modal-stat">
                <div class="modal-stat-val">{{ stat.value }}</div>
                <div class="modal-stat-label">{{ stat.label }}</div>
              </div>
            </div>

            <!-- Tags -->
            <div style="margin-bottom:24px;">
              <p style="font-size:0.68rem;font-weight:600;letter-spacing:0.15em;color:var(--muted);margin-bottom:10px;">TECH STACK</p>
              <span v-for="tag in project.tags" :key="tag" class="skill-tag">{{ tag }}</span>
            </div>

            <!-- Links -->
            <div style="display:flex;flex-wrap:wrap;gap:12px;">
              <template v-if="project.links.length">
                <a
                  v-for="link in project.links"
                  :key="link.url"
                  :href="link.url"
                  target="_blank"
                  rel="noopener"
                  class="btn-primary"
                  style="font-size:0.85rem;padding:10px 22px;"
                >
                  {{ link.icon }} {{ link.label }}
                  <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                  </svg>
                </a>
              </template>
              <span v-else class="confidential-note">
                🔒 Internal / confidential project — not publicly accessible.
              </span>
            </div>
          </div>

        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { watch } from 'vue'

const props = defineProps({
  project: { type: Object, default: null }
})
defineEmits(['close'])

// Lock body scroll when modal is open
watch(() => props.project, (val) => {
  document.body.style.overflow = val ? 'hidden' : ''
})
</script>

<style scoped>
.close-btn {
  background: rgba(255,255,255,0.06);
  border: 1px solid var(--border); color: var(--muted);
  border-radius: 8px; padding: 6px 10px; cursor: pointer;
  flex-shrink: 0; transition: color 0.2s, border-color 0.2s;
}
.close-btn:hover { color: #fff; border-color: rgba(30,144,255,0.4); }

.modal-stat {
  background: rgba(30,144,255,0.08); border: 1px solid rgba(30,144,255,0.18);
  border-radius: 8px; padding: 10px 16px; text-align: center; min-width: 90px;
}
.modal-stat-val {
  font-size: 1.15rem; font-weight: 800; color: var(--blue);
  font-family: 'Outfit', sans-serif;
}
.modal-stat-label { font-size: 0.68rem; color: var(--muted); margin-top: 3px; }

.confidential-note {
  font-size: 0.8rem; color: var(--muted); font-style: italic;
}
</style>
