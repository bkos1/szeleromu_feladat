import { createRouter, createWebHistory } from 'vue-router'
import MegyeValaszto from '@/components/MegyeValaszto.vue'
import ToronyReszletek from '@/components/ToronyReszletek.vue'

const routes = [
  { path: '/', component: MegyeValaszto },
  {
    path: '/torony/:helyszinId',
    name: 'ToronyReszletek',
    component: ToronyReszletek
  }
]

export default createRouter({
  history: createWebHistory(),
  routes
})