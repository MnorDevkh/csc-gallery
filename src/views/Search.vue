<script setup>
import { ref, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ImageGrid from '../components/ImageGrid.vue'
import Pagination from '../components/Pagination.vue'
import { getImages } from '../services/imageService'

const route = useRoute()
const router = useRouter()
const images = ref([])
const total = ref(0)
const loading = ref(false)
const limit = 24

const q = computed(() => route.query.q ?? '')
const page = computed({
  get: () => Math.max(1, Number(route.query.page) || 1),
  set: (p) => {
    router.push({ name: 'Search', query: { ...route.query, page: String(p) } })
  },
})

async function load() {
  loading.value = true
  try {
    const res = await getImages({
      q: q.value || undefined,
      sort: route.query.sort ?? 'newest',
      page: page.value,
      limit,
    })
    images.value = res.items
    total.value = res.total
  } finally {
    loading.value = false
  }
}

watch(
  () => [route.query.q, route.query.page, route.query.sort],
  () => load(),
  { immediate: true }
)

function onPageChange(p) {
  page.value = p
}
</script>

<template>
  <main class="mx-auto max-w-7xl flex-1 px-4 py-6 sm:px-6">
    <h1 class="text-2xl font-bold text-[var(--color-text)]">
      Search results
      <template v-if="q"> for “{{ q }}”</template>
    </h1>
    <p v-if="!loading" class="mt-1 text-sm text-[var(--color-text-muted)]">
      {{ total }} result{{ total !== 1 ? 's' : '' }}
    </p>
    <div v-if="loading" class="flex justify-center py-12">
      <div class="h-10 w-10 animate-spin rounded-full border-2 border-[var(--color-primary)] border-t-transparent" role="status" aria-label="Loading" />
    </div>
    <template v-else>
      <ImageGrid :images="images" />
      <div v-if="total > 0" class="mt-8 flex justify-center">
        <Pagination
          :current-page="page"
          :total-items="total"
          :page-size="limit"
          @update:page="onPageChange"
        />
      </div>
      <div v-else class="py-12 text-center text-[var(--color-text-muted)]">
        No results. Try a different keyword.
      </div>
    </template>
  </main>
</template>
