<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentPage: { type: Number, required: true },
  totalItems: { type: Number, required: true },
  pageSize: { type: Number, required: true },
})

const emit = defineEmits(['update:page'])

const totalPages = computed(() =>
  Math.max(1, Math.ceil(props.totalItems / props.pageSize))
)

const hasPrev = computed(() => props.currentPage > 1)
const hasNext = computed(() => props.currentPage < totalPages.value)

function go(p) {
  const page = Math.max(1, Math.min(p, totalPages.value))
  emit('update:page', page)
}
</script>

<template>
  <nav class="flex items-center justify-center gap-2" aria-label="Pagination">
    <button
      type="button"
      class="rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm disabled:opacity-50"
      :disabled="!hasPrev"
      aria-label="Previous page"
      @click="go(currentPage - 1)"
    >
      Previous
    </button>
    <span class="px-2 text-sm text-[var(--color-text-muted)]">
      Page {{ currentPage }} of {{ totalPages }}
    </span>
    <button
      type="button"
      class="rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm disabled:opacity-50"
      :disabled="!hasNext"
      aria-label="Next page"
      @click="go(currentPage + 1)"
    >
      Next
    </button>
  </nav>
</template>
