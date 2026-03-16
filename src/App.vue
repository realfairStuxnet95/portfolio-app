<template>
  <div>
    <TheNavbar />

    <main>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection @open-modal="openModal" />
      <BlogSection />
      <EducationSection />
      <ContactSection />
    </main>

    <TheFooter />

    <!-- Global project modal -->
    <ProjectModal :project="activeProject" @close="closeModal" />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

import TheNavbar        from '@/components/TheNavbar.vue'
import HeroSection      from '@/components/HeroSection.vue'
import AboutSection     from '@/components/AboutSection.vue'
import SkillsSection    from '@/components/SkillsSection.vue'
import ExperienceSection from '@/components/ExperienceSection.vue'
import ProjectsSection  from '@/components/ProjectsSection.vue'
import BlogSection      from '@/components/BlogSection.vue'
import EducationSection from '@/components/EducationSection.vue'
import ContactSection   from '@/components/ContactSection.vue'
import TheFooter        from '@/components/TheFooter.vue'
import ProjectModal     from '@/components/ProjectModal.vue'

// ── Modal state ──────────────────────────────────────────
const activeProject = ref(null)

function openModal(project) {
  activeProject.value = project
}
function closeModal() {
  activeProject.value = null
}

// Close modal on Escape key
function handleKeydown(e) {
  if (e.key === 'Escape') closeModal()
}

onMounted(()  => document.addEventListener('keydown', handleKeydown))
onUnmounted(() => document.removeEventListener('keydown', handleKeydown))
</script>
