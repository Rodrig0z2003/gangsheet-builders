import { createRouter, createWebHistory } from 'vue-router'

import Home from '../components/Home.vue'
import Editor from '../components/Editor.vue'

const routes = [
  {
    path: '/',
    name: 'Design',
    component: Home,  // La ruta principal ahora es tu vista 'design'
  },
  {
    path: '/editor',
    name: 'Editor',
    component: Editor
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    return { top: 0 }
  },
})

export default router