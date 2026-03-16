# Samuel Manikiza Sugira — Portfolio (Vue 3)

A fully responsive personal portfolio built with **Vue 3 Composition API**, **Vite**, and **TailwindCSS**.

---

## ⚡ Tech Stack

| Tool            | Purpose                          |
|-----------------|----------------------------------|
| Vue 3           | UI framework (Composition API)   |
| Vite 5          | Build tool & dev server          |
| TailwindCSS 3   | Utility-first styling            |
| Vue Router 4    | (ready to extend with routing)   |

---

## 📁 Project Structure

```
samuel-portfolio/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.js               # App entry point
    ├── App.vue               # Root component + modal state
    ├── style.css             # Global styles + CSS variables
    ├── data/
    │   ├── projects.js       # All 6 project records
    │   ├── experience.js     # 4 work experience entries
    │   ├── skills.js         # Skill groups, certs, expertise cards
    │   └── blog.js           # 7 blog post records
    └── components/
        ├── TheNavbar.vue     # Fixed nav + mobile hamburger menu
        ├── HeroSection.vue   # Hero with animated stats
        ├── AboutSection.vue  # Bio + expertise grid
        ├── SkillsSection.vue # Tech stack + certifications
        ├── ExperienceSection.vue  # Timeline of 4 roles
        ├── ProjectsSection.vue    # 6 clickable project cards
        ├── ProjectModal.vue       # Reusable project detail modal
        ├── BlogSection.vue        # Featured post + 6-card grid
        ├── EducationSection.vue   # 2 education cards
        ├── ContactSection.vue     # Contact info + reactive form
        └── TheFooter.vue          # Footer with social links
```

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## 🧩 Component Architecture

All sections follow the same pattern — **data lives in `src/data/`**, components import only what they need:

```js
// Example: SkillsSection.vue
import { skillGroups, certifications } from '@/data/skills.js'
```

### Modal system
The project modal is managed in `App.vue` using a shared `activeProject` ref:

```js
// App.vue
const activeProject = ref(null)
function openModal(project) { activeProject.value = project }
function closeModal()       { activeProject.value = null }
```

`ProjectsSection` emits `open-modal` → `App.vue` handles it → passes `project` prop to `ProjectModal`.

### Contact form
The form in `ContactSection.vue` uses `v-model` bindings and a simulated async submit.
Wire it to a real backend by replacing the `setTimeout` in `handleSubmit()`:

```js
// ContactSection.vue — replace this:
await new Promise(resolve => setTimeout(resolve, 1200))

// With your own API call, e.g. Formspree:
await fetch('https://formspree.io/f/YOUR_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form.value)
})
```

---

## 🎨 Theming

All colours are defined as CSS variables in `src/style.css`:

```css
:root {
  --blue:    #1E90FF;
  --blue-dim:#1a7de0;
  --dark:    #060c14;
  --dark2:   #0b1523;
  --card:    #101e30;
  --border:  rgba(30,144,255,0.15);
  --text:    #e2eaf4;
  --muted:   #7a93b0;
}
```

---

## 📝 Updating Content

| What to update    | Where                      |
|-------------------|----------------------------|
| Projects          | `src/data/projects.js`     |
| Work experience   | `src/data/experience.js`   |
| Skills / certs    | `src/data/skills.js`       |
| Blog posts        | `src/data/blog.js`         |
| Education         | `src/components/EducationSection.vue` |
| Contact details   | `src/components/ContactSection.vue`   |

---

## 📄 License

MIT — free to use and adapt.
