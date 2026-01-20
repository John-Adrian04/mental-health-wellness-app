import { createRouter, createWebHistory } from 'vue-router'
import Wellness from '../views/Wellness.vue'
import Breathing from '../views/Breathing.vue'
import AiSupport from '../views/AiSupport.vue'
import About from '../views/AboutView.vue'

const routes = [
  { path: '/wellness', name: 'Wellness', component: Wellness },
  { path: '/breathing', name: 'Breathing', component: Breathing },
  { path: '/ai-support', name: 'AiSupport', component: AiSupport },
  { path: '/about', name: 'About', component: About },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router