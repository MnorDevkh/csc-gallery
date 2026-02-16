<script setup>
defineProps({
  class: { type: String, default: '' },
})
</script>

<template>
  <div
    class="inline-block h-10 w-10 animate-spin rounded-full border-2 border-[var(--color-primary)] border-t-transparent"
    :class="$props.class"
    role="status"
    aria-label="Loading"
  />
</template>
