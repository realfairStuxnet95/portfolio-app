<template>
  <nav ref="navRef">
    <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <!-- Logo -->
      <a href="#home" class="logo">SMS<span>.</span>dev</a>

      <!-- Desktop links -->
      <div class="hidden md:flex items-center gap-8">
        <a v-for="link in navLinks" :key="link.href" :href="link.href" class="nav-link">
          {{ link.label }}
        </a>
      </div>
      <a href="mailto:manikizasugirasamuel@gmail.com" class="btn-primary hidden md:inline-flex" style="padding:9px 22px;font-size:0.8rem;">
        Hire Me
      </a>

      <!-- Hamburger -->
      <button class="hamburger md:hidden" @click="toggleMenu" aria-label="Toggle menu">
        <svg v-if="!menuOpen" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
        <svg v-else width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>

    <!-- Mobile dropdown -->
    <Transition name="mobile-menu">
      <div v-if="menuOpen" class="mobile-drawer">
        <div class="max-w-6xl mx-auto px-6 pb-5 pt-2">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="mobile-nav-link"
            @click="closeMenu"
          >
            {{ link.label }}
          </a>
          <a
            href="mailto:manikizasugirasamuel@gmail.com"
            class="btn-primary"
            style="margin-top:16px;width:100%;justify-content:center;font-size:0.88rem;"
            @click="closeMenu"
          >
            Hire Me
          </a>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const navLinks = [
  { href: '#about',      label: 'About' },
  { href: '#skills',     label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects',   label: 'Projects' },
  { href: '#blog',       label: 'Blog' },
  { href: '#contact',    label: 'Contact' },
]

const menuOpen = ref(false)
const navRef   = ref(null)

function toggleMenu() { menuOpen.value = !menuOpen.value }
function closeMenu()  { menuOpen.value = false }

// function handleOutsideClick(e) {
//   if (navRef.value && !navRef.value.contains(e.target)) closeMenu()
// }
function handleOutsideClick(e) {
  if (!menuOpen.value) return

  if (navRef.value && !navRef.value.contains(e.target)) {
    closeMenu()
  }
}
function handleEsc(e) {
  if (e.key === 'Escape') closeMenu()
}

onMounted(() => {
  document.addEventListener('click', handleOutsideClick)
  document.addEventListener('keydown', handleEsc)
})
onUnmounted(() => {
  document.removeEventListener('click', handleOutsideClick)
  document.removeEventListener('keydown', handleEsc)
})
</script>

<style scoped>
nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  background: rgba(6,12,20,0.88); backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border);
}
.logo {
  font-family: 'Outfit', sans-serif; font-weight: 800; font-size: 1.15rem;
  color: #fff; text-decoration: none; letter-spacing: -0.01em;
}
.logo span { color: var(--blue); }

.hamburger {
  color: var(--blue);
  background: rgba(30,144,255,0.08);
  border: 1px solid rgba(30,144,255,0.2);
  border-radius: 8px; cursor: pointer;
  padding: 7px 9px; display: flex; align-items: center; justify-content: center;
}
.mobile-drawer {
  background: var(--dark2); border-top: 1px solid var(--border);
}
</style>
