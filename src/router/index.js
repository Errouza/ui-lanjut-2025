import { createRouter, createWebHistory } from 'vue-router'

import TodoView from '@/views/TodoView.vue'
import CompletedView from '@/views/CompletedView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: TodoView },
    { path: '/completed', component: CompletedView },
  ],
})

export default router
