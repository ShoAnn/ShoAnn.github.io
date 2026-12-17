# Anwar — Resume SPA

A single-page resume and portfolio app for M. Shokhibul Anwar, built with Vue 3, TypeScript, and Vite. Content is ported from the `main` branch of this repository.

## Routes

Hash-based routing, so it works as a static SPA:

- `#/` — home: about, skills, experience, education, projects, contact
- `#/projects/rag-chatbot` — RAG Legal Chatbot project details
- `#/projects/get-a-job` — Get a Job project details

## Development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

`npm run build` runs `vue-tsc` type-checking and the Vite production build.

## Structure

- `src/data/resume.ts` — resume content and project data
- `src/App.vue` — layout, navigation, and hash routing
- `src/views/HomeView.vue` — resume sections
- `src/views/ProjectView.vue` — project detail page
- `src/assets/main.css` — global styles (light/dark aware)
