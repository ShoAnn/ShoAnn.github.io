<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import {
  contacts,
  experience,
  getYearsSince,
  organizations,
  profile,
  projects,
  schoolEducation,
  skills,
  universityEducation,
} from '../data/resume'

const age = getYearsSince(profile.birthDate)
const isFreshGrad = getYearsSince(profile.graduatedDate) < 1

const copiedLabel = ref<string | null>(null)
const copiedKey = ref(0)
let copiedTimer: ReturnType<typeof setTimeout> | undefined

async function copyContact(label: string, value?: string) {
  if (!value) return
  try {
    await navigator.clipboard.writeText(value)
  } catch {
    return
  }
  copiedLabel.value = label
  copiedKey.value += 1
  clearTimeout(copiedTimer)
  copiedTimer = setTimeout(() => {
    copiedLabel.value = null
  }, 2000)
}

onUnmounted(() => clearTimeout(copiedTimer))
</script>

<template>
  <div class="home">
    <section class="hero">
      <h1>{{ profile.shortName }} <span class="accent">| {{ profile.title }}</span></h1>
      <p class="tagline">{{ profile.tagline }}</p>
    </section>

    <section id="experience" class="section">
      <h2 class="section-title">Experience</h2>
      <div v-for="job in experience" :key="job.role" class="card">
        <div class="card-heading">
          <div>
            <h3 class="card-title">{{ job.role }}</h3>
            <p class="muted">{{ job.company }}</p>
          </div>
        </div>
        <ul class="bullet-list">
          <li v-for="point in job.points" :key="point">{{ point }}</li>
        </ul>
      </div>
    </section>

    <section id="skills" class="section">
      <h2 class="section-title">Skills</h2>
      <div class="skill-grid">
        <div v-for="group in skills" :key="group.category" class="card">
          <h3 class="card-title">{{ group.category }}</h3>
          <ul class="chip-list">
            <li v-for="item in group.items" :key="item" class="chip">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section id="education" class="section">
      <h2 class="section-title">Education &amp; Organizations</h2>
      <div class="two-col">
        <div class="card">
          <h3 class="card-title">Education</h3>
          <div v-for="item in universityEducation" :key="item.institution" class="entry">
            <p class="entry-title">{{ item.institution }}</p>
            <p class="muted">{{ item.detail }}</p>
          </div>
          <div v-for="item in schoolEducation" :key="item.institution" class="entry">
            <p class="entry-title">{{ item.institution }}</p>
            <p class="muted">{{ item.detail }}</p>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">Organizational Experience</h3>
          <div v-for="item in organizations" :key="item.organization" class="entry">
            <p class="entry-title">{{ item.organization }}</p>
            <p class="muted">{{ item.role }} · {{ item.duration }}</p>
          </div>
        </div>
      </div>
    </section>

    <section id="projects" class="section">
      <h2 class="section-title">Featured Projects</h2>
      <div class="project-grid">
        <a
          v-for="project in projects"
          :key="project.slug"
          class="card project-card"
          :href="`#/projects/${project.slug}`"
        >
          <h3 class="card-title">{{ project.title }}</h3>
          <p class="muted">{{ project.tagline }}</p>
          <span class="card-link">View project →</span>
        </a>
      </div>
    </section>

    <section id="contact" class="section">
      <h2 class="section-title">Contact</h2>
      <div class="card contact-list">
        <div v-for="contact in contacts" :key="contact.label" class="contact-row">
          <span class="muted">{{ contact.label }}</span>
          <span v-if="contact.copyValue" class="copy-wrap">
            <Transition name="copied" mode="out-in">
              <span
                v-if="copiedLabel === contact.label"
                :key="copiedKey"
                class="copied-indicator"
                aria-live="polite"
                >Copied</span
              >
            </Transition>
            <button
              type="button"
              class="copy-button"
              :aria-label="`Copy ${contact.label}`"
              title="Click to copy"
              @click="copyContact(contact.label, contact.copyValue)"
            >
              {{ contact.value }}
            </button>
          </span>
          <a v-else-if="contact.href" :href="contact.href" target="_blank" rel="noreferrer">{{ contact.value }}</a>
          <span v-else>{{ contact.value }}</span>
        </div>
      </div>
    </section>
  </div>
</template>
