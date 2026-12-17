<script setup lang="ts">
import type { Project } from '../data/resume'

defineProps<{ project: Project }>()
</script>

<template>
  <article class="project-view">
    <a class="back-link-top" href="#projects">← Back to resume</a>

    <header class="project-header">
      <h1>{{ project.title }}</h1>
      <p class="tagline">{{ project.tagline }}</p>
      <div v-if="project.links.length" class="project-links">
        <a
          v-for="link in project.links"
          :key="link.url"
          class="button button-ghost"
          :href="link.url"
          target="_blank"
          rel="noreferrer"
        >
          {{ link.label }}
        </a>
      </div>
    </header>

    <section class="section">
      <h2 class="section-title">Overview</h2>
      <div class="card">
        <p>{{ project.overview }}</p>
        <template v-if="project.goals">
          <h3 class="card-title spaced">Goals</h3>
          <ul class="bullet-list">
            <li v-for="goal in project.goals" :key="goal">{{ goal }}</li>
          </ul>
        </template>
        <template v-if="project.howItWorks">
          <h3 class="card-title spaced">How it works</h3>
          <p>{{ project.howItWorks }}</p>
          <img
            v-if="project.howItWorksImage"
            class="project-image"
            :src="project.howItWorksImage"
            alt="RAG implementation diagram"
          />
        </template>
        <template v-if="project.timeline">
          <h3 class="card-title spaced">Timeline</h3>
          <ul class="bullet-list">
            <li v-for="item in project.timeline" :key="item">{{ item }}</li>
          </ul>
        </template>
      </div>
    </section>

    <section v-if="project.techStack" class="section">
      <h2 class="section-title">Tech Stack</h2>
      <div class="skill-grid">
        <div v-for="group in project.techStack" :key="group.category" class="card">
          <h3 class="card-title">{{ group.category }}</h3>
          <ul class="chip-list">
            <li v-for="item in group.items" :key="item" class="chip chip-wide">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section v-if="project.features" class="section">
      <h2 class="section-title">{{ project.featuresTitle ?? 'Features' }}</h2>
      <div class="card">
        <ul class="bullet-list">
          <li v-for="feature in project.features" :key="feature">{{ feature }}</li>
        </ul>
        <template v-if="project.upcoming">
          <h3 class="card-title spaced">Upcoming Features</h3>
          <ul class="bullet-list">
            <li v-for="item in project.upcoming" :key="item">{{ item }}</li>
          </ul>
        </template>
      </div>
    </section>

    <section v-if="project.challenges || project.lessons" class="section">
      <h2 class="section-title">Insights</h2>
      <div class="two-col">
        <div v-if="project.challenges" class="card">
          <h3 class="card-title">Challenges</h3>
          <ul class="bullet-list">
            <li v-for="item in project.challenges" :key="item">{{ item }}</li>
          </ul>
        </div>
        <div v-if="project.lessons" class="card">
          <h3 class="card-title">Lessons Learned</h3>
          <ul class="bullet-list">
            <li v-for="item in project.lessons" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
      <div v-if="project.takeaways" class="card spaced-card">
        <h3 class="card-title">Key Takeaways</h3>
        <ul class="bullet-list">
          <li v-for="item in project.takeaways" :key="item">{{ item }}</li>
        </ul>
      </div>
    </section>
  </article>
</template>
