<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function goHome() {
  router.push({ name: 'Home' })
}
</script>

<template>
  <footer class="mt-auto border-t border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
    <div class="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div class="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <a
          href="/"
          class="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
          @click.prevent="goHome"
        >
          CSC Gallery
        </a>
        <p class="text-sm text-[var(--color-text-muted)]">
          Image gallery – like a mini Pexels
        </p>
      </div>
    </div>
  </footer>
</template>
