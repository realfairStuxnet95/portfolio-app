<template>
  <section class="edu-section">
    <div class="max-w-6xl mx-auto px-6">
      <div style="text-align:center;margin-bottom:48px;">
        <p class="section-label">BACKGROUND</p>
        <h2 class="section-heading">Education &amp; <span style="color:var(--blue);">Training</span></h2>
      </div>

      <div class="grid md:grid-cols-2 gap-6" style="max-width:780px;margin:0 auto;">
        <div v-for="item in education" :key="item.degree" class="card p-7 edu-card">
          <div style="font-size:1.8rem;margin-bottom:12px;">{{ item.icon }}</div>
          <h3 style="font-size:1rem;font-weight:700;color:#fff;margin-bottom:4px;">{{ item.degree }}</h3>
          <p style="font-size:0.85rem;color:var(--blue);font-weight:500;margin-bottom:8px;">{{ item.school }}</p>
          <p style="font-size:0.78rem;color:var(--muted);">{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const education = [
  {
    icon: '🎓',
    degree: 'Bachelor of Computer Science',
    school: 'Ngozi University',
    desc: 'Foundation in computer science, algorithms, data structures, and software engineering principles.',
  },
  {
    icon: '🇯🇵',
    degree: 'ICT Engineer Development Program',
    school: 'Kobe Institute of Computing, Japan',
    desc: 'International engineering training in Japan covering advanced ICT development methodologies.',
  },
]
</script>

<style scoped>
.edu-section { padding: 80px 0; background: var(--dark); }
.edu-card    { border-left: 3px solid var(--blue); }
</style>
