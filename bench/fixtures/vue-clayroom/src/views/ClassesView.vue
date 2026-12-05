<script setup lang="ts">
import { computed, ref } from "vue"

import BaseButton from "@/components/BaseButton.vue"
import BaseDialog from "@/components/BaseDialog.vue"
import ClassCard from "@/components/ClassCard.vue"
import { bookings, classes, type Level, type PotteryClass } from "@/data/classes"

const level = ref<Level | "all">("all")
const days = ["Weekdays", "Weekends", "Evenings"]
const day = ref<string | null>(null)
const booking = ref<PotteryClass | null>(null)
const mine = ref([...bookings])

const shown = computed(() =>
  classes.filter((c) => level.value === "all" || c.level === level.value)
)

function titleOf(classId: string) {
  return classes.find((c) => c.id === classId)?.title
}

function cancel(id: string) {
  mine.value = mine.value.filter((b) => b.id !== id)
}
</script>

<template>
  <section class="page">
    <h1>Classes</h1>
    <p class="lead">{{ shown.length }} classes this week · book up to 48 hours before</p>

    <div class="filters">
      <select v-model="level">
        <option value="all">All levels</option>
        <option value="beginner">Beginner</option>
        <option value="intermediate">Intermediate</option>
        <option value="advanced">Advanced</option>
      </select>
      <span
        v-for="d in days"
        :key="d"
        class="chip"
        :class="{ on: day === d }"
        @click="day = day === d ? null : d"
      >
        {{ d }}
      </span>
    </div>

    <div class="grid">
      <ClassCard v-for="c in shown" :key="c.id" :item="c" @book="booking = $event" />
    </div>

    <h2>My bookings</h2>
    <ul class="mine">
      <li v-for="b in mine" :key="b.id">
        {{ titleOf(b.classId) }}
        <BaseButton variant="ghost" @click="cancel(b.id)">Cancel</BaseButton>
      </li>
    </ul>

    <BaseDialog :open="booking !== null" title="Book this class" @close="booking = null">
      <p>{{ booking?.title }}, {{ booking?.day }} at {{ booking?.time }}.</p>
      <BaseButton @click="booking = null">Confirm booking</BaseButton>
    </BaseDialog>
  </section>
</template>

<style scoped>
.page {
  padding: var(--space-6) var(--space-4);
}
h1 {
  margin: 0;
  font-size: var(--font-title);
}
.lead {
  margin: var(--space-1) 0 var(--space-6);
  color: var(--color-text-muted);
}
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
}
select {
  height: 40px;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-surface);
  font: inherit;
}
.chip {
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: 999px;
  cursor: pointer;
}
.chip.on {
  background: var(--color-text);
  color: var(--color-surface);
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, 320px);
  gap: var(--space-4);
}
h2 {
  margin: var(--space-6) 0 var(--space-3);
  font-size: 18px;
}
.mine {
  margin: 0;
  padding: 0;
  list-style: none;
}
.mine li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-2) 0;
  border-bottom: 1px solid var(--color-border);
}
</style>
