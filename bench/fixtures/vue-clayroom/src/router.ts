import { createRouter, createWebHistory } from "vue-router"

import AccountView from "./views/AccountView.vue"
import ClassDetailView from "./views/ClassDetailView.vue"
import ClassesView from "./views/ClassesView.vue"
import HomeView from "./views/HomeView.vue"

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: HomeView },
    { path: "/classes", component: ClassesView },
    { path: "/classes/:id", component: ClassDetailView },
    { path: "/account", component: AccountView },
  ],
})
