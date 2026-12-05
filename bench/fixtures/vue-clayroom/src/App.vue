<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router"

import logo from "./assets/logo.svg"
</script>

<template>
  <header class="top">
    <RouterLink to="/" aria-label="Clayroom home">
      <img :src="logo" alt="" width="28" height="28" />
    </RouterLink>
    <nav>
      <RouterLink to="/classes">Classes</RouterLink>
      <RouterLink to="/account">My account</RouterLink>
    </nav>
  </header>
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
.top {
  display: flex;
  align-items: center;
  gap: var(--space-6);
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface);
}
nav {
  display: flex;
  gap: var(--space-4);
}
nav a {
  color: var(--color-text-secondary);
  text-decoration: none;
}
nav a.router-link-active {
  color: var(--color-text);
  font-weight: 600;
}
</style>
