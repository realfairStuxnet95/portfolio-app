<template>
  <section id="about" class="about-section">
    <div class="max-w-6xl mx-auto px-6">
      <div class="grid md:grid-cols-2 gap-16 items-center">

        <!-- Text -->
        <div>
          <p class="section-label">WHO I AM</p>
          <h2 class="section-heading" style="margin-bottom:24px;">
            Crafting Software That <span style="color:var(--blue);">Scales</span>
          </h2>
          <p class="bio-text">
            Highly motivated Software Engineer with over <strong style="color:var(--text);">8 years</strong>
            of experience designing, developing, and maintaining scalable web, mobile, and cloud-based
            applications. Proven experience working with fintech companies, media organizations, and
            enterprise teams across Rwanda and internationally.
          </p>
          <p class="bio-text" style="margin-bottom:32px;">
            Passionate about writing clean, maintainable code and building systems that solve real-world
            problems — from loan platforms processing <strong style="color:var(--text);">over 1 billion RWF</strong>,
            to government systems serving thousands of daily citizens.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:12px;">
            <a href="https://github.com/realfairStuxnet95" target="_blank" class="btn-outline social-btn">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/sugira-m-s-502734b3/" target="_blank" class="btn-outline social-btn">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
          </div>
        </div>

        <!-- Expertise grid -->
        <div class="grid grid-cols-2 gap-4">
          <div v-for="card in expertiseCards" :key="card.title" class="card p-5">
            <div class="exp-icon" style="margin-bottom:12px;">{{ card.icon }}</div>
            <h4 style="font-size:0.9rem;font-weight:700;color:#fff;margin-bottom:6px;">{{ card.title }}</h4>
            <p style="font-size:0.78rem;color:var(--muted);line-height:1.6;">{{ card.desc }}</p>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { expertiseCards } from '@/data/skills.js'
</script>

<style scoped>
.about-section { background: var(--dark2); padding: 100px 0; }
.bio-text { color: var(--muted); line-height: 1.85; font-size: 0.95rem; margin-bottom: 16px; }
.social-btn { padding: 9px 20px; font-size: 0.8rem; }
</style>
