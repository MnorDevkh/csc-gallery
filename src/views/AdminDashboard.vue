<script setup>
import { ref, onMounted } from 'vue'
import { getStats } from '../services/adminService'

const stats = ref(null)
const loading = ref(true)

onMounted(async () => {
  try {
    stats.value = await getStats()
  } catch {
    stats.value = null
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <main class="mx-auto max-w-7xl flex-1 px-4 py-6 sm:px-6">
    <h1 class="text-2xl font-bold text-[var(--color-text)]">Dashboard</h1>
    <div v-if="loading" class="mt-6 flex justify-center py-12">
      <div class="h-10 w-10 animate-spin rounded-full border-2 border-[var(--color-primary)] border-t-transparent" />
    </div>
    <div v-else-if="stats" class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div class="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-4">
        <p class="text-sm text-[var(--color-text-muted)]">Total images</p>
        <p class="text-2xl font-bold text-[var(--color-text)]">{{ stats.totalImages }}</p>
      </div>
      <div class="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-4">
        <p class="text-sm text-[var(--color-text-muted)]">Total downloads</p>
        <p class="text-2xl font-bold text-[var(--color-text)]">{{ stats.totalDownloads }}</p>
      </div>
      <div class="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-4">
        <p class="text-sm text-[var(--color-text-muted)]">Total views</p>
        <p class="text-2xl font-bold text-[var(--color-text)]">{{ stats.totalViews }}</p>
      </div>
      <div v-if="stats.totalUsers !== undefined" class="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-4">
        <p class="text-sm text-[var(--color-text-muted)]">Total users</p>
        <p class="text-2xl font-bold text-[var(--color-text)]">{{ stats.totalUsers }}</p>
      </div>
    </div>
    <div v-else class="mt-6 text-[var(--color-text-muted)]">Failed to load stats.</div>
    <div class="mt-8 flex gap-4">
      <router-link
        :to="{ name: 'AdminUpload' }"
        class="rounded-lg bg-[var(--color-primary)] px-4 py-2 text-white hover:opacity-90"
      >
        Upload image
      </router-link>
      <router-link
        :to="{ name: 'AdminImages' }"
        class="rounded-lg border border-[var(--color-border)] px-4 py-2 hover:bg-[var(--color-border)]"
      >
        Manage images
      </router-link>
    </div>
  </main>
</template>
