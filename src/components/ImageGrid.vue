<script setup>
import ImageCard from './ImageCard.vue'

defineProps({
  images: { type: Array, default: () => [] },
})
</script>

<template>
  <div
    class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
  >
    <ImageCard
      v-for="image in images"
      :key="image.id"
      :image="image"
    />
  </div>
</template>
