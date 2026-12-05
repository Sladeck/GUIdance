<script setup lang="ts">
defineProps<{ open: boolean; title: string }>()
const emit = defineEmits<{ close: [] }>()
</script>

<template>
  <div v-if="open" class="scrim" @click.self="emit('close')">
    <div class="dialog">
      <h2>{{ title }}</h2>
      <slot />
    </div>
  </div>
</template>

<style scoped>
.scrim {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgb(0 0 0 / 0.4);
}
.dialog {
  width: min(420px, 90vw);
  padding: var(--space-6);
  background: var(--color-surface);
  border-radius: var(--radius);
}
h2 {
  margin: 0 0 var(--space-4);
  font-size: var(--font-title);
}
</style>
