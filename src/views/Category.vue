<script setup>
import { ref, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ImageGrid from '../components/ImageGrid.vue'
import FilterPanel from '../components/FilterPanel.vue'
import Pagination from '../components/Pagination.vue'
import Breadcrumb from '../components/Breadcrumb.vue'
import { getCategoryBySlug, getImagesByCategory } from '../services/categoryService'

const route = useRoute()
const router = useRouter()
const category = ref(null)
const images = ref([])
const total = ref(0)
const loading = ref(false)
const limit = 24

const slug = computed(() => route.params.slug)
const page = computed({
  get: () => Math.max(1, Number(route.query.page) || 1),
  set: (p) => {
    router.push({ path: route.path, query: { ...route.query, page: String(p) } })
  },
})

async function load() {
  if (!slug.value) return
  loading.value = true
  try {
    category.value = await getCategoryBySlug(slug.value)
    const res = await getImagesByCategory(slug.value, {
      sort: route.query.sort ?? 'newest',
      page: page.value,
      limit,
    })
    images.value = res.items
    total.value = res.total
  } catch {
    category.value = null
    images.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

watch(
  () => [route.params.slug, route.query],
  () => load(),
  { immediate: true }
)

function onPageChange(p) {
  page.value = p
}
</script>

<template>
  <main class="mx-auto max-w-7xl flex-1 px-4 py-6 sm:px-6">
    <Breadcrumb
      :items="[
        { label: 'Home', to: { name: 'Home' } },
        { label: category?.name ?? slug ?? 'Category', to: null },
      ]"
    />
    <h1 v-if="category" class="mt-4 text-2xl font-bold text-[var(--color-text)]">
      {{ category.name }}
    </h1>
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
        No images in this category.
      </div>
    </template>
  </main>
</template>
