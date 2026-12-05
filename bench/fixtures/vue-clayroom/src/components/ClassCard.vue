<script setup lang="ts">
import { useRouter } from "vue-router"

import type { PotteryClass } from "@/data/classes"
import BaseButton from "./BaseButton.vue"

const props = defineProps<{ item: PotteryClass }>()
const emit = defineEmits<{ book: [item: PotteryClass]; save: [item: PotteryClass] }>()
const router = useRouter()

function fill() {
  if (props.item.spotsLeft === 0) return "var(--color-full)"
  if (props.item.spotsLeft <= 2) return "var(--color-low)"
  return "var(--color-ok)"
}
</script>

<template>
  <div class="card" @click="router.push(`/classes/${item.id}`)">
    <img :src="item.photo" alt="" class="photo" />
    <div class="head">
      <h3>{{ item.title }}</h3>
      <button class="save" @click.stop="emit('save', item)">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M12 21s-7-4.4-9.3-8.6C1 9 3 5 6.5 5c2 0 3.5 1.2 4.5 2.6C12 6.2 13.5 5 15.5 5 19 5 21 9 21.3 12.4 19 16.6 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="2" />
        </svg>
      </button>
    </div>
    <p class="meta">{{ item.day }} · {{ item.time }} · with {{ item.teacher }}</p>
    <div class="bar" :style="{ background: fill() }" />
    <BaseButton :disabled="item.spotsLeft === 0" @click.stop="emit('book', item)">
      {{ item.spotsLeft === 0 ? "Full" : "Book" }}
    </BaseButton>
  </div>
</template>

<style scoped>
.card {
  width: 320px;
  padding: var(--space-4);
  background: var(--color-surface);
  border-radius: var(--radius);
  cursor: pointer;
}
.photo {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: var(--radius);
}
.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: var(--space-3) 0 var(--space-1);
}
h3 {
  margin: 0;
  font-size: 16px;
}
.save {
  width: 44px;
  height: 44px;
  border: 0;
  background: none;
  color: var(--color-text-secondary);
  cursor: pointer;
}
.meta {
  margin: 0 0 var(--space-3);
  color: var(--color-text-muted);
  font-size: var(--font-small);
}
.bar {
  height: 4px;
  margin-bottom: var(--space-3);
  border-radius: 2px;
}
</style>
