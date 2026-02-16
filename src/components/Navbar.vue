<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../store/auth'
import { useThemeStore } from '../store/theme'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const themeStore = useThemeStore()

const searchQuery = ref(route.query.q ?? '')

const isAdmin = computed(() => route.path.startsWith('/admin'))

function goHome() {
  router.push({ name: 'Home' })
}

function onSearch() {
  if (searchQuery.value.trim()) {
    router.push({ name: 'Search', query: { q: searchQuery.value.trim() } })
  } else {
    router.push({ name: 'Home' })
  }
}

function toggleTheme() {
  themeStore.setTheme(themeStore.isDark ? 'light' : 'dark')
}

function goToAdmin() {
  router.push({ name: 'AdminDashboard' })
}

function logout() {
  authStore.logout()
  router.push({ name: 'Home' })
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
    <nav class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
      <a
        href="/"
        class="text-xl font-semibold text-[var(--color-text)] hover:opacity-80"
        @click.prevent="goHome"
      >
        CSC Gallery
      </a>
      <div v-if="!isAdmin" class="flex flex-1 items-center justify-center gap-2 max-w-xl">
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Search images..."
          class="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          @keydown.enter="onSearch"
        />
        <button
          type="button"
          class="rounded-lg bg-[var(--color-primary)] px-4 py-2 text-white hover:opacity-90"
          @click="onSearch"
        >
          Search
        </button>
      </div>
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="rounded-lg p-2 text-[var(--color-text-muted)] hover:bg-[var(--color-border)] hover:text-[var(--color-text)]"
          :aria-label="themeStore.isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="toggleTheme"
        >
          <span v-if="themeStore.isDark">☀️</span>
          <span v-else>🌙</span>
        </button>
        <template v-if="authStore.isAuthenticated">
          <button
            v-if="!isAdmin"
            type="button"
            class="rounded-lg px-3 py-2 text-sm text-[var(--color-text)] hover:bg-[var(--color-border)]"
            @click="goToAdmin"
          >
            Admin
          </button>
          <button
            type="button"
            class="rounded-lg px-3 py-2 text-sm text-[var(--color-text)] hover:bg-[var(--color-border)]"
            @click="logout"
          >
            Logout
          </button>
        </template>
        <router-link
          v-else-if="!isAdmin"
          :to="{ name: 'Login' }"
          class="rounded-lg bg-[var(--color-primary)] px-3 py-2 text-sm text-white hover:opacity-90"
        >
          Login
        </router-link>
      </div>
    </nav>
  </header>
</template>
