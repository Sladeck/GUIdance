<script setup lang="ts">
import { computed } from "vue"
import { RouterLink, useRoute } from "vue-router"

import { classes } from "@/data/classes"

const route = useRoute()
const item = computed(() => classes.find((c) => c.id === route.params.id))
</script>

<template>
  <section class="page">
    <RouterLink to="/classes">Back to classes</RouterLink>
    <h1>{{ item?.title ?? "Class not found" }}</h1>
    <p v-if="item">{{ item.day }} at {{ item.time }}, with {{ item.teacher }}.</p>
  </section>
</template>

<style scoped>
.page {
  padding: var(--space-6) var(--space-4);
}
</style>
