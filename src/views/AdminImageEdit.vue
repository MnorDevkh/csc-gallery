<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getImageById, updateImage } from '../services/imageService'
import { getCategories } from '../services/categoryService'

const route = useRoute()
const router = useRouter()
const image = ref(null)
const categories = ref([])
const form = reactive({
  title: '',
  description: '',
  categoryId: '',
  tags: '',
  isFeatured: false,
})
const errors = ref({})
const loading = ref(false)
const saving = ref(false)

const id = computed(() => route.params.id)

onMounted(async () => {
  loading.value = true
  try {
    const [imgRes, catRes] = await Promise.all([
      getImageById(id.value),
      getCategories(),
    ])
    image.value = imgRes
    categories.value = catRes
    form.title = imgRes.title
    form.description = imgRes.description ?? ''
    form.categoryId = imgRes.categoryId ?? ''
    form.tags = imgRes.tags?.map((t) => t.name).join(', ') ?? ''
    form.isFeatured = imgRes.isFeatured ?? false
  } catch {
    image.value = null
  } finally {
    loading.value = false
  }
})

async function submit() {
  if (!image.value) return
  errors.value = {}
  if (!form.title.trim()) {
    errors.value.title = 'Title is required'
    return
  }
  saving.value = true
  try {
    await updateImage(image.value.id, {
      title: form.title,
      description: form.description || undefined,
      categoryId: form.categoryId || undefined,
      tags: form.tags.trim() ? form.tags.split(',').map((s) => s.trim()).filter(Boolean) : undefined,
      isFeatured: form.isFeatured,
    })
    router.push({ name: 'AdminImages' })
  } catch (err) {
    errors.value.submit = err?.message ?? 'Update failed'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <main class="mx-auto max-w-2xl flex-1 px-4 py-6 sm:px-6">
    <h1 class="text-2xl font-bold text-[var(--color-text)]">Edit image</h1>
    <div v-if="loading" class="mt-6 flex justify-center py-12">
      <div class="h-10 w-10 animate-spin rounded-full border-2 border-[var(--color-primary)] border-t-transparent" />
    </div>
    <template v-else-if="image">
      <div class="mt-4">
        <img :src="image.thumbnailUrl || image.url" :alt="image.title" class="max-h-48 rounded-lg object-contain" />
      </div>
      <form class="mt-6 flex flex-col gap-4" @submit.prevent="submit">
        <div>
          <label for="title" class="block text-sm font-medium text-[var(--color-text)]">Title *</label>
          <input
            id="title"
            v-model="form.title"
            type="text"
            class="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)]"
          />
          <p v-if="errors.title" class="mt-1 text-sm text-red-500">{{ errors.title }}</p>
        </div>
        <div>
          <label for="description" class="block text-sm font-medium text-[var(--color-text)]">Description</label>
          <textarea
            id="description"
            v-model="form.description"
            rows="3"
            class="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)]"
          />
        </div>
        <div>
          <label for="category" class="block text-sm font-medium text-[var(--color-text)]">Category</label>
          <select
            id="category"
            v-model="form.categoryId"
            class="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)]"
          >
            <option value="">—</option>
            <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
          </select>
        </div>
        <div>
          <label for="tags" class="block text-sm font-medium text-[var(--color-text)]">Tags (comma-separated)</label>
          <input
            id="tags"
            v-model="form.tags"
            type="text"
            class="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)]"
          />
        </div>
        <div class="flex items-center gap-2">
          <input
            id="featured"
            v-model="form.isFeatured"
            type="checkbox"
            class="rounded border-[var(--color-border)]"
          />
          <label for="featured" class="text-sm text-[var(--color-text)]">Featured</label>
        </div>
        <p v-if="errors.submit" class="text-sm text-red-500">{{ errors.submit }}</p>
        <div class="flex gap-3">
          <button
            type="submit"
            class="rounded-lg bg-[var(--color-primary)] px-4 py-2 text-white hover:opacity-90 disabled:opacity-50"
            :disabled="saving"
          >
            {{ saving ? 'Saving…' : 'Save' }}
          </button>
          <router-link
            :to="{ name: 'AdminImages' }"
            class="rounded-lg border border-[var(--color-border)] px-4 py-2 hover:bg-[var(--color-border)]"
          >
            Cancel
          </router-link>
        </div>
      </form>
    </template>
    <div v-else class="mt-6 text-[var(--color-text-muted)]">Image not found.</div>
  </main>
</template>
