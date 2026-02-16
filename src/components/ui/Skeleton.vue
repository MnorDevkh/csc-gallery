<script setup>
defineProps({
  class: { type: String, default: '' },
})
</script>

<template>
  <div
    class="animate-pulse rounded bg-[var(--color-border)]"
    :class="$props.class"
  />
</template>
