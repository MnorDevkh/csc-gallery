<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getCategories } from '../services/categoryService'

const route = useRoute()
const router = useRouter()
const categories = ref([])
const categoryId = ref(route.query.category ?? '')
const tag = ref(route.query.tag ?? '')
const sort = ref(route.query.sort ?? 'newest')

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'views', label: 'Most viewed' },
  { value: 'downloads', label: 'Most downloaded' },
]

watch(
  () => route.query,
  (query) => {
    categoryId.value = query.category ?? ''
    tag.value = query.tag ?? ''
    sort.value = query.sort ?? 'newest'
  }
)

onMounted(async () => {
  try {
    categories.value = await getCategories()
  } catch {
    categories.value = []
  }
})

function applyFilters() {
  const query = { ...route.query }
  if (categoryId.value) query.category = categoryId.value
  else delete query.category
  if (tag.value) query.tag = tag.value
  else delete query.tag
  query.sort = sort.value
  query.page = '1'
  router.push({ name: 'Home', query })
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <select
      v-model="categoryId"
      class="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
      @change="applyFilters"
    >
      <option value="">All categories</option>
      <option v-for="cat in categories" :key="cat.id" :value="cat.id">
        {{ cat.name }}
      </option>
    </select>
    <input
      v-model="tag"
      type="text"
      placeholder="Filter by tag"
      class="w-32 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
      @keydown.enter="applyFilters"
    />
    <select
      v-model="sort"
      class="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
      @change="applyFilters"
    >
      <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">
        {{ opt.label }}
      </option>
    </select>
    <button
      type="button"
      class="rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm text-[var(--color-text)] hover:bg-[var(--color-border)]"
      @click="applyFilters"
    >
      Apply
    </button>
  </div>
</template>
