<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import HomeView from './views/HomeView.vue'
import ProjectView from './views/ProjectView.vue'
import { profile, projects } from './data/resume'

const hash = ref(window.location.hash)

const activeSection = ref('')
let ticking = false

const updateActiveSection = () => {
  if (activeProject.value) {
    activeSection.value = ''
    return
  }
  const line = Math.max(120, window.innerHeight * 0.35)
  let current = ''
  for (const item of navItems) {
    const el = document.getElementById(item.id)
    if (!el) continue
    if (el.getBoundingClientRect().top <= line) current = item.id
  }
  activeSection.value = current
}

const onScroll = () => {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    updateActiveSection()
    ticking = false
  })
}

const onHashChange = () => {
  hash.value = window.location.hash
  const target = window.location.hash
  nextTick(() => {
    if (target.startsWith('#/projects/')) {
      window.scrollTo({ top: 0 })
    } else if (target && target !== '#/') {
      document.getElementById(target.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    }
    updateActiveSection()
  })
}

onMounted(() => {
  window.addEventListener('hashchange', onHashChange)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  updateActiveSection()
})
onBeforeUnmount(() => {
  window.removeEventListener('hashchange', onHashChange)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})

const projectSlug = computed(() => {
  const match = /^#\/projects\/([^/]+)$/.exec(hash.value)
  return match?.[1]
})

const activeProject = computed(() =>
  projectSlug.value ? projects.find((project) => project.slug === projectSlug.value) : undefined,
)

const navItems = [
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Education', id: 'education' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
]
</script>

<template>
  <div class="app">
    <header class="site-header">
      <div class="container header-inner">
        <nav v-if="!activeProject" class="nav" aria-label="Resume sections">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="`#${item.id}`"
            :class="{ active: activeSection === item.id }"
          >
            {{ item.label }}
          </a>
        </nav>

        <a v-else class="back-link" href="#projects">← Back to resume</a>
      </div>
    </header>

    <main class="container">
      <ProjectView v-if="activeProject" :project="activeProject" />
      <HomeView v-else />
    </main>

    <footer class="site-footer">
      <div class="container">
        <p>{{ profile.name }} · 2026</p>
      </div>
    </footer>
  </div>
</template>
