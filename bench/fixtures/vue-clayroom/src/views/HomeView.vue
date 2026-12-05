<script setup lang="ts">
import { RouterLink } from "vue-router"
</script>

<template>
  <section class="page">
    <h1>Welcome to Clayroom</h1>
    <p>Small classes, shared wheels, plenty of clay.</p>
    <RouterLink to="/classes">See this week's classes</RouterLink>
  </section>
</template>

<style scoped>
.page {
  padding: var(--space-6) var(--space-4);
}
</style>
