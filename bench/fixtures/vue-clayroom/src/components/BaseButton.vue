<script setup lang="ts">
defineProps<{ variant?: "primary" | "ghost"; disabled?: boolean }>()
</script>

<template>
  <button class="btn" :class="variant ?? 'primary'" :disabled="disabled">
    <slot />
  </button>
</template>

<style scoped>
.btn {
  height: 40px;
  padding: 0 var(--space-4);
  border: 0;
  border-radius: 999px;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
.btn:focus {
  outline: none;
}
.primary {
  background: var(--color-accent);
  color: var(--color-on-accent);
}
.ghost {
  background: transparent;
  color: var(--color-text);
}
.btn:disabled {
  background: var(--color-disabled-bg);
  color: var(--color-disabled-text);
  cursor: not-allowed;
}
</style>
