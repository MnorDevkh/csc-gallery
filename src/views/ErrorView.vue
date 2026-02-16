<script setup>
import { useRouter } from 'vue-router'

defineProps({
  title: { type: String, default: '' },
  message: { type: String, default: '' },
})

const router = useRouter()

function goHome() {
  router.push({ name: 'Home' })
}

function retry() {
  router.go(0)
}
</script>

<template>
  <div class="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
    <h1 class="text-2xl font-bold text-[var(--color-text)]">
      {{ title ?? 'Something went wrong' }}
    </h1>
    <p class="text-center text-[var(--color-text-muted)]">
      {{ message ?? 'An error occurred. Please try again.' }}
    </p>
    <div class="flex gap-3">
      <button
        type="button"
        class="rounded-lg bg-[var(--color-primary)] px-4 py-2 text-white hover:opacity-90"
        @click="retry"
      >
        Retry
      </button>
      <button
        type="button"
        class="rounded-lg border border-[var(--color-border)] px-4 py-2 hover:bg-[var(--color-border)]"
        @click="goHome"
      >
        Go home
      </button>
    </div>
  </div>
</template>
