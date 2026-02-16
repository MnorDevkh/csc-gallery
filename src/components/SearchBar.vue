<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const q = ref(route.query.q ?? '')

watch(
  () => route.query.q,
  (v) => {
    q.value = v ?? ''
  }
)

function search() {
  const query = { ...route.query }
  if (q.value.trim()) {
    query.q = q.value.trim()
    query.page = '1'
  } else {
    delete query.q
  }
  router.push({ name: 'Home', query })
}
</script>

<template>
  <div class="flex gap-2">
    <input
      v-model="q"
      type="search"
      placeholder="Search by title..."
      class="min-w-[200px] flex-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
      @keydown.enter="search"
    />
    <button
      type="button"
      class="rounded-lg bg-[var(--color-primary)] px-4 py-2 text-white hover:opacity-90"
      @click="search"
    >
      Search
    </button>
  </div>
</template>
