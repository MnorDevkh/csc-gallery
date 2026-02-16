<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getImages, deleteImage, togglePublishImage } from '../services/imageService'

const router = useRouter()
const images = ref([])
const total = ref(0)
const loading = ref(false)
const page = ref(1)
const limit = 20

async function load() {
  loading.value = true
  try {
    const res = await getImages({ page: page.value, limit })
    images.value = res.items
    total.value = res.total
  } finally {
    loading.value = false
  }
}

onMounted(() => load())

const totalPages = computed(() => Math.max(1, Math.ceil(total.value / limit)))

async function remove(img) {
  if (!confirm(`Delete "${img.title}"?`)) return
  try {
    await deleteImage(img.id)
    await load()
  } catch {
    // show error in UI if needed
  }
}

async function togglePublish(img) {
  try {
    await togglePublishImage(img.id, !img.isPublished)
    img.isPublished = !img.isPublished
  } catch {
    // ignore
  }
}
</script>

<template>
  <main class="mx-auto max-w-7xl flex-1 px-4 py-6 sm:px-6">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <h1 class="text-2xl font-bold text-[var(--color-text)]">Manage images</h1>
      <router-link
        :to="{ name: 'AdminUpload' }"
        class="rounded-lg bg-[var(--color-primary)] px-4 py-2 text-white hover:opacity-90"
      >
        Upload image
      </router-link>
    </div>
    <div v-if="loading" class="mt-6 flex justify-center py-12">
      <div class="h-10 w-10 animate-spin rounded-full border-2 border-[var(--color-primary)] border-t-transparent" />
    </div>
    <div v-else class="mt-6 overflow-x-auto">
      <table class="w-full min-w-[600px] border-collapse border border-[var(--color-border)]">
        <thead>
          <tr class="bg-[var(--color-bg-elevated)]">
            <th class="border border-[var(--color-border)] px-3 py-2 text-left text-sm font-medium">Image</th>
            <th class="border border-[var(--color-border)] px-3 py-2 text-left text-sm font-medium">Title</th>
            <th class="border border-[var(--color-border)] px-3 py-2 text-left text-sm font-medium">Views</th>
            <th class="border border-[var(--color-border)] px-3 py-2 text-left text-sm font-medium">Downloads</th>
            <th class="border border-[var(--color-border)] px-3 py-2 text-left text-sm font-medium">Date</th>
            <th class="border border-[var(--color-border)] px-3 py-2 text-left text-sm font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="img in images" :key="img.id" class="border-b border-[var(--color-border)]">
            <td class="border border-[var(--color-border)] p-2">
              <img
                :src="img.thumbnailUrl || img.url"
                :alt="img.title"
                class="h-12 w-12 object-cover"
              />
            </td>
            <td class="border border-[var(--color-border)] px-3 py-2">{{ img.title }}</td>
            <td class="border border-[var(--color-border)] px-3 py-2">{{ img.viewCount }}</td>
            <td class="border border-[var(--color-border)] px-3 py-2">{{ img.downloadCount }}</td>
            <td class="border border-[var(--color-border)] px-3 py-2 text-sm">{{ new Date(img.uploadedAt).toLocaleDateString() }}</td>
            <td class="border border-[var(--color-border)] px-3 py-2">
              <div class="flex flex-wrap gap-2">
                <router-link
                  :to="{ name: 'ImageDetail', params: { id: img.id } }"
                  class="rounded border border-[var(--color-border)] px-2 py-1 text-sm hover:bg-[var(--color-border)]"
                >
                  View
                </router-link>
                <router-link
                  :to="{ name: 'AdminImageEdit', params: { id: img.id } }"
                  class="rounded border border-[var(--color-border)] px-2 py-1 text-sm hover:bg-[var(--color-border)]"
                >
                  Edit
                </router-link>
                <button
                  type="button"
                  class="rounded border border-[var(--color-border)] px-2 py-1 text-sm hover:bg-[var(--color-border)]"
                  @click="togglePublish(img)"
                >
                  {{ img.isPublished !== false ? 'Unpublish' : 'Publish' }}
                </button>
                <button
                  type="button"
                  class="rounded border border-red-500/50 px-2 py-1 text-sm text-red-500 hover:bg-red-500/10"
                  @click="remove(img)"
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-if="!loading && total > 0" class="mt-4 flex justify-between">
      <button
        type="button"
        class="rounded border border-[var(--color-border)] px-3 py-2 text-sm disabled:opacity-50"
        :disabled="page <= 1"
        @click="page--; load()"
      >
        Previous
      </button>
      <span class="py-2 text-sm text-[var(--color-text-muted)]">Page {{ page }} of {{ totalPages }}</span>
      <button
        type="button"
        class="rounded border border-[var(--color-border)] px-3 py-2 text-sm disabled:opacity-50"
        :disabled="page >= totalPages"
        @click="page++; load()"
      >
        Next
      </button>
    </div>
    <div v-if="!loading && images.length === 0" class="py-12 text-center text-[var(--color-text-muted)]">
      No images yet. Upload one to get started.
    </div>
  </main>
</template>
