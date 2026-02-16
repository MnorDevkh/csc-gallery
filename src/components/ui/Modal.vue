<script setup>
defineProps({
  title: { type: String, default: '' },
})

const open = defineModel('open', { default: false })
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      @click.self="open = false"
    >
      <div
        class="relative max-h-[90vh] max-w-4xl overflow-auto rounded-lg bg-[var(--color-bg)] shadow-xl"
        @click.stop
      >
        <div class="sticky top-0 flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2">
          <h2 class="text-lg font-semibold text-[var(--color-text)]">{{ title }}</h2>
          <button
            type="button"
            class="rounded p-2 text-[var(--color-text-muted)] hover:bg-[var(--color-border)]"
            aria-label="Close"
            @click="open = false"
          >
            ✕
          </button>
        </div>
        <div class="p-4">
          <slot />
        </div>
      </div>
    </div>
  </Teleport>
</template>
