<script setup>
import { ref, watch, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ImageGrid from '../components/ImageGrid.vue'
import SearchBar from '../components/SearchBar.vue'
import FilterPanel from '../components/FilterPanel.vue'
import Pagination from '../components/Pagination.vue'
import { getImages } from '../services/imageService'
import Spinner from '../components/ui/Spinner.vue'

const route = useRoute()
const router = useRouter()
const images = ref([])
const featured = ref([])
const total = ref(0)
const loading = ref(false)
const limit = 24

const page = computed({
  get: () => Math.max(1, Number(route.query.page) || 1),
  set: (p) => {
    router.push({ query: { ...route.query, page: String(p) } })
  },
})

const hasFilters = computed(() => {
  const q = route.query.q ?? ''
  const categoryId = route.query.category
  const tag = route.query.tag
  return !!(q || categoryId || tag)
})

async function loadFeatured() {
  try {
    const res = await getImages({ featured: true, limit: 6 })
    featured.value = res.items
  } catch {
    featured.value = []
  }
}

async function load() {
  loading.value = true
  try {
    const q = route.query.q ?? ''
    const categoryId = route.query.category
    const tag = route.query.tag
    const sort = route.query.sort ?? 'newest'
    const res = await getImages({
      q: q || undefined,
      categoryId: categoryId || undefined,
      tag: tag || undefined,
      sort,
      page: page.value,
      limit,
    })
    images.value = res.items
    total.value = res.total
  } catch {
    images.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

watch(
  () => route.query,
  () => load(),
  { immediate: true }
)

onMounted(() => {
  if (!hasFilters.value) loadFeatured()
})

function onPageChange(p) {
  page.value = p
}
</script>

<template>
  <main class="mx-auto max-w-7xl flex-1 px-4 py-6 sm:px-6">
    <div v-if="featured.length && !hasFilters" class="mb-8">
      <h2 class="mb-4 text-xl font-semibold text-[var(--color-text)]">Featured</h2>
      <ImageGrid :images="featured" />
    </div>
    <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <SearchBar />
      <FilterPanel />
    </div>
    <div v-if="loading" class="flex justify-center py-12">
      <Spinner />
    </div>
    <ImageGrid v-else :images="images" />
    <div v-if="!loading && total > 0" class="mt-8 flex justify-center">
      <Pagination
        :current-page="page"
        :total-items="total"
        :page-size="limit"
        @update:page="onPageChange"
      />
    </div>
    <div
      v-else-if="!loading && images.length === 0"
      class="py-12 text-center text-[var(--color-text-muted)]"
    >
      No images found. Try different filters or search.
    </div>
  </main>
</template>
