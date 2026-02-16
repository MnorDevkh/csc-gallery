<script setup>
import { computed } from 'vue'

const props = defineProps({
  image: { type: Object, required: true },
})

const thumbnailUrl = computed(() => props.image.thumbnailUrl || props.image.url)
</script>

<template>
  <router-link
    :to="{ name: 'ImageDetail', params: { id: image.id } }"
    class="group block overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] transition hover:border-[var(--color-primary)]"
  >
    <div class="aspect-[4/3] overflow-hidden bg-[var(--color-border)]">
      <img
        :src="thumbnailUrl"
        :alt="image.title"
        class="h-full w-full object-cover transition group-hover:scale-105"
        loading="lazy"
      />
    </div>
    <div class="p-3">
      <h3 class="line-clamp-2 font-medium text-[var(--color-text)]">
        {{ image.title }}
      </h3>
      <div class="mt-1 flex gap-3 text-xs text-[var(--color-text-muted)]">
        <span>{{ image.viewCount }} views</span>
        <span>{{ image.downloadCount }} downloads</span>
      </div>
    </div>
  </router-link>
</template>
