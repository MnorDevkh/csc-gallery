<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { uploadImage } from '../services/imageService'
import { getCategories } from '../services/categoryService'

const router = useRouter()
const categories = ref([])
const form = reactive({
  title: '',
  description: '',
  categoryId: '',
  tags: '',
  file: null,
})
const previewUrl = ref(null)
const errors = ref({})
const loading = ref(false)

const fileInputRef = ref(null)
const dropZoneRef = ref(null)

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX_SIZE_MB = 10
const MAX_SIZE = MAX_SIZE_MB * 1024 * 1024

function onDrop(e) {
  const file = e.dataTransfer?.files?.[0]
  if (file) onFileChange({ target: { files: [file] } })
}

onMounted(async () => {
  try {
    categories.value = await getCategories()
  } catch {
    categories.value = []
  }
})

function onFileChange(e) {
  const input = e.target
  const file = input.files?.[0]
  if (!file) return
  if (!ALLOWED_TYPES.includes(file.type)) {
    errors.value.file = `Allowed: JPG, PNG, WebP`
    return
  }
  if (file.size > MAX_SIZE) {
    errors.value.file = `Max size ${MAX_SIZE_MB}MB`
    return
  }
  errors.value.file = ''
  form.file = file
  previewUrl.value = URL.createObjectURL(file)
}

function validate() {
  const e = {}
  if (!form.title.trim()) e.title = 'Title is required'
  if (!form.file) e.file = 'Image file is required'
  else if (!ALLOWED_TYPES.includes(form.file.type)) e.file = 'Allowed: JPG, PNG, WebP'
  else if (form.file.size > MAX_SIZE) e.file = `Max size ${MAX_SIZE_MB}MB`
  errors.value = e
  return Object.keys(e).length === 0
}

async function submit() {
  if (!validate()) return
  loading.value = true
  try {
    const fd = new FormData()
    fd.append('title', form.title)
    if (form.description) fd.append('description', form.description)
    if (form.categoryId) fd.append('categoryId', form.categoryId)
    if (form.tags.trim()) fd.append('tags', form.tags.trim())
    if (form.file) fd.append('file', form.file)
    await uploadImage(fd)
    router.push({ name: 'AdminImages' })
  } catch (err) {
    errors.value.submit = err?.message ?? 'Upload failed'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="mx-auto max-w-2xl flex-1 px-4 py-6 sm:px-6">
    <h1 class="text-2xl font-bold text-[var(--color-text)]">Upload image</h1>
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
          placeholder="nature, landscape"
          class="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)]"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-[var(--color-text)]">Image *</label>
        <div
          ref="dropZoneRef"
          role="button"
          tabindex="0"
          class="mt-1 flex min-h-[160px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-[var(--color-border)] p-4"
          :class="{ 'border-red-500': errors.file }"
          @click="fileInputRef?.click()"
          @dragover.prevent
          @drop.prevent="onDrop"
        >
          <input
            ref="fileInputRef"
            type="file"
            accept=".jpg,.jpeg,.png,.webp"
            class="hidden"
            @change="onFileChange"
          />
          <p v-if="!previewUrl" class="text-[var(--color-text-muted)]">Drag & drop or click to select</p>
          <img v-else :src="previewUrl" alt="Preview" class="max-h-40 object-contain" />
        </div>
        <p v-if="errors.file" class="mt-1 text-sm text-red-500">{{ errors.file }}</p>
      </div>
      <p v-if="errors.submit" class="text-sm text-red-500">{{ errors.submit }}</p>
      <div class="flex gap-3">
        <button
          type="submit"
          class="rounded-lg bg-[var(--color-primary)] px-4 py-2 text-white hover:opacity-90 disabled:opacity-50"
          :disabled="loading"
        >
          {{ loading ? 'Uploading…' : 'Upload' }}
        </button>
        <router-link
          :to="{ name: 'AdminImages' }"
          class="rounded-lg border border-[var(--color-border)] px-4 py-2 hover:bg-[var(--color-border)]"
        >
          Cancel
        </router-link>
      </div>
    </form>
  </main>
</template>
