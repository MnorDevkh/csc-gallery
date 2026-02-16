<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function goHome() {
  router.push({ name: 'Home' })
}
</script>

<template>
  <div class="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
    <h1 class="text-4xl font-bold text-[var(--color-text)]">404</h1>
    <p class="text-[var(--color-text-muted)]">Page not found.</p>
    <button
      type="button"
      class="rounded-lg bg-[var(--color-primary)] px-4 py-2 text-white hover:opacity-90"
      @click="goHome"
    >
      Go home
    </button>
  </div>
</template>
