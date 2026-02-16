<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getImageById, incrementView, downloadImage, likeImage, unlikeImage } from '../services/imageService'
import { formatDate } from '../utils/formatDate'
import Modal from '../components/ui/Modal.vue'
import Spinner from '../components/ui/Spinner.vue'

const route = useRoute()
const router = useRouter()
const image = ref(null)
const loading = ref(true)
const notFound = ref(false)
const lightboxOpen = ref(false)
const downloadDisabled = ref(false)
const viewTracked = ref(false)

const imageId = computed(() => route.params.id)

async function load() {
  loading.value = true
  notFound.value = false
  try {
    image.value = await getImageById(imageId.value)
    if (!viewTracked.value) {
      viewTracked.value = true
      await incrementView(imageId.value)
    }
  } catch (e) {
    if (e.response?.status === 404) notFound.value = true
    else throw e
  } finally {
    loading.value = false
  }
}

onMounted(() => load())

async function handleDownload() {
  if (!image.value || downloadDisabled.value) return
  downloadDisabled.value = true
  try {
    const blob = await downloadImage(image.value.id)
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `${image.value.title.replace(/\s+/g, '-')}.jpg`
    a.click()
    URL.revokeObjectURL(a.href)
    image.value = { ...image.value, downloadCount: image.value.downloadCount + 1 }
  } finally {
    setTimeout(() => { downloadDisabled.value = false }, 1000)
  }
}

function copyLink() {
  const url = window.location.href
  navigator.clipboard.writeText(url)
}

async function toggleLike() {
  if (!image.value) return
  try {
    if (image.value.likeCount !== undefined) {
      await (image.value.likeCount > 0 ? unlikeImage(image.value.id) : likeImage(image.value.id))
      image.value = {
        ...image.value,
        likeCount: (image.value.likeCount ?? 0) + (image.value.likeCount > 0 ? -1 : 1),
      }
    }
  } catch {
    // ignore
  }
}

function goBack() {
  router.back()
}
</script>

<template>
  <main class="mx-auto max-w-5xl flex-1 px-4 py-6 sm:px-6">
    <div v-if="loading" class="flex justify-center py-12">
      <Spinner />
    </div>
    <div v-else-if="notFound" class="py-12 text-center">
      <p class="text-[var(--color-text-muted)]">Image not found.</p>
      <button
        type="button"
        class="mt-4 rounded-lg bg-[var(--color-primary)] px-4 py-2 text-white"
        @click="goBack"
      >
        Go back
      </button>
    </div>
    <template v-else-if="image">
      <div class="flex flex-col gap-6 lg:flex-row">
        <div class="flex-1">
          <button
            type="button"
            class="block w-full overflow-hidden rounded-lg border border-[var(--color-border)]"
            @click="lightboxOpen = true"
          >
            <img
              :src="image.url"
              :alt="image.title"
              class="w-full object-contain"
            />
          </button>
        </div>
        <aside class="w-full lg:w-80">
          <h1 class="text-2xl font-bold text-[var(--color-text)]">{{ image.title }}</h1>
          <p v-if="image.description" class="mt-2 text-[var(--color-text-muted)]">
            {{ image.description }}
          </p>
          <dl class="mt-4 space-y-2 text-sm">
            <div>
              <dt class="text-[var(--color-text-muted)]">Uploaded</dt>
              <dd>{{ formatDate(image.uploadedAt) }}</dd>
            </div>
            <div v-if="image.uploadedBy">
              <dt class="text-[var(--color-text-muted)]">By</dt>
              <dd>{{ image.uploadedBy }}</dd>
            </div>
            <div>
              <dt class="text-[var(--color-text-muted)]">Views</dt>
              <dd>{{ image.viewCount }}</dd>
            </div>
            <div>
              <dt class="text-[var(--color-text-muted)]">Downloads</dt>
              <dd>{{ image.downloadCount }}</dd>
            </div>
          </dl>
          <div v-if="image.tags?.length" class="mt-4 flex flex-wrap gap-2">
            <router-link
              v-for="t in image.tags"
              :key="t.id"
              :to="{ name: 'Search', query: { tag: t.name } }"
              class="rounded bg-[var(--color-border)] px-2 py-1 text-xs text-[var(--color-text)] hover:bg-[var(--color-primary)] hover:text-white"
            >
              {{ t.name }}
            </router-link>
          </div>
          <div class="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              class="rounded-lg bg-[var(--color-primary)] px-4 py-2 text-white hover:opacity-90 disabled:opacity-50"
              :disabled="downloadDisabled"
              @click="handleDownload"
            >
              Download
            </button>
            <button
              v-if="image.likeCount !== undefined"
              type="button"
              class="rounded-lg border border-[var(--color-border)] px-4 py-2 hover:bg-[var(--color-border)]"
              @click="toggleLike"
            >
              ❤️ {{ image.likeCount }}
            </button>
            <button
              type="button"
              class="rounded-lg border border-[var(--color-border)] px-4 py-2 hover:bg-[var(--color-border)]"
              @click="copyLink"
            >
              Copy link
            </button>
          </div>
        </aside>
      </div>
      <Modal v-model:open="lightboxOpen" :title="image.title">
        <img :src="image.url" :alt="image.title" class="max-h-[85vh] w-full object-contain" />
      </Modal>
    </template>
  </main>
</template>
