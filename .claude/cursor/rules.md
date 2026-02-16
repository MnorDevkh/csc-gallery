Project Rules – Vue + FastAPI Image Platform
1️⃣ General Rules

Always use TypeScript in frontend

Always use async/await

Do not use inline CSS

Follow clean architecture

No business logic inside Vue components

API calls must be in services/

Never duplicate code

Always use environment variables for URLs

2️⃣ Frontend Rules (Vue 3 + Vite)
Stack

Vue 3 (Composition API only)

TypeScript

Vue Router

Pinia

Axios

TailwindCSS

Folder Structure
src/
  components/
  views/
  router/
  store/
  services/
  types/
  utils/
Component Rules

Use <script setup lang="ts">

Keep components under 300 lines

One component = one responsibility

Reusable UI components must go in components/ui

Views must not contain API logic

State Management

Authentication stored in Pinia

Token stored in localStorage

Use Axios interceptor for JWT

API Rules

All API calls must be inside /services/api.ts

Never call axios directly inside components

Handle errors globally

Example:

// services/imageService.ts
export const getImages = async () => {
  return api.get("/images")
}
Routing Rules

Protect /admin route

Use navigation guards

Public routes must not require auth