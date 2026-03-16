<template>
  <section id="contact" class="contact-section">
    <!-- Glow bg -->
    <div class="contact-glow"></div>

    <div class="max-w-6xl mx-auto px-6" style="position:relative;">
      <div style="text-align:center;margin-bottom:56px;">
        <p class="section-label">LET'S TALK</p>
        <h2 class="section-heading">Get In <span style="color:var(--blue);">Touch</span></h2>
        <p style="color:var(--muted);font-size:0.95rem;margin-top:12px;max-width:480px;margin-left:auto;margin-right:auto;line-height:1.7;">
          Open to full-time roles, freelance projects, and collaborations. Let's build something great together.
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-8" style="max-width:860px;margin:0 auto;">

        <!-- Contact info -->
        <div style="display:flex;flex-direction:column;gap:14px;">
          <div v-for="item in contactInfo" :key="item.label" class="card p-5 contact-item">
            <div class="exp-icon" style="flex-shrink:0;">
              <span v-if="item.iconType === 'emoji'">{{ item.icon }}</span>
              <svg v-else-if="item.iconType === 'github'" width="20" height="20" fill="currentColor" style="color:var(--blue);" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </div>
            <div>
              <p style="font-size:0.7rem;color:var(--muted);margin-bottom:2px;letter-spacing:0.08em;">{{ item.label }}</p>
              <a v-if="item.href" :href="item.href" :target="item.external ? '_blank' : undefined" rel="noopener" class="contact-link" :style="item.accent ? 'color:var(--blue)' : 'color:#fff'">
                {{ item.value }}
              </a>
              <p v-else style="font-size:0.88rem;color:#fff;font-weight:500;">{{ item.value }}</p>
            </div>
          </div>
        </div>

        <!-- Contact form -->
        <div class="card p-7">
          <h3 style="font-size:1rem;font-weight:700;color:#fff;margin-bottom:20px;">Send a Message</h3>
          <form style="display:flex;flex-direction:column;gap:14px;" @submit.prevent="handleSubmit">
            <div>
              <label class="form-label">YOUR NAME</label>
              <input v-model="form.name" type="text" placeholder="John Doe" class="form-input" required/>
            </div>
            <div>
              <label class="form-label">EMAIL ADDRESS</label>
              <input v-model="form.email" type="email" placeholder="john@example.com" class="form-input" required/>
            </div>
            <div>
              <label class="form-label">MESSAGE</label>
              <textarea v-model="form.message" rows="4" placeholder="Tell me about your project..." class="form-input" style="resize:vertical;" required></textarea>
            </div>
            <button type="submit" class="btn-primary" style="width:100%;justify-content:center;">
              {{ sending ? 'Sending…' : 'Send Message' }}
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
              </svg>
            </button>
            <p v-if="sent" style="font-size:0.82rem;color:#4ade80;text-align:center;">✓ Message sent! I'll be in touch soon.</p>
          </form>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({ name: '', email: '', message: '' })
const sending = ref(false)
const sent    = ref(false)

async function handleSubmit() {
  sending.value = true
  // Simulate async send — wire up to your backend / EmailJS / Formspree here
  await new Promise(resolve => setTimeout(resolve, 1200))
  sending.value = false
  sent.value    = true
  form.value    = { name: '', email: '', message: '' }
  setTimeout(() => { sent.value = false }, 5000)
}

const contactInfo = [
  { label: 'EMAIL',    iconType: 'emoji', icon: '📧', href: 'mailto:manikizasugirasamuel@gmail.com', value: 'manikizasugirasamuel@gmail.com', accent: false },
  { label: 'PHONE',    iconType: 'emoji', icon: '📱', href: 'tel:+250785426359',              value: '+250 785 426 359',          accent: false },
  { label: 'LOCATION', iconType: 'emoji', icon: '📍', href: null,                              value: 'Kigali, Rwanda',            accent: false },
  { label: 'LINKEDIN', iconType: 'emoji', icon: '💼', href: 'https://www.linkedin.com/in/sugira-m-s-502734b3/', external: true, value: 'sugira-m-s-502734b3', accent: true },
  { label: 'GITHUB',   iconType: 'github',             href: 'https://github.com/realfairStuxnet95',             external: true, value: 'realfairStuxnet95',    accent: true },
]
</script>

<style scoped>
.contact-section { padding: 100px 0; background: var(--dark2); position: relative; overflow: hidden; }
.contact-glow {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%);
  width: 600px; height: 600px; pointer-events: none;
  background: radial-gradient(circle, rgba(30,144,255,0.07) 0%, transparent 70%);
}
.contact-item { display: flex; align-items: center; gap: 14px; }
.contact-link { font-size: 0.88rem; font-weight: 500; text-decoration: none; transition: opacity 0.2s; }
.contact-link:hover { opacity: 0.8; }
</style>
