<script setup>
defineProps({
  items: { type: Array, default: () => [] },
})
</script>

<template>
  <nav class="flex items-center gap-2 text-sm text-[var(--color-text-muted)]" aria-label="Breadcrumb">
    <template v-for="(item, i) in items" :key="i">
      <router-link
        v-if="item.to"
        :to="item.to"
        class="hover:text-[var(--color-text)]"
      >
        {{ item.label }}
      </router-link>
      <span v-else class="text-[var(--color-text)]">{{ item.label }}</span>
      <span v-if="i < items.length - 1" class="opacity-60">/</span>
    </template>
  </nav>
</template>
