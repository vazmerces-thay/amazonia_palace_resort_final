import { createRouter, createWebHistory } from 'vue-router'

import InicioView from '../views/InicioView.vue'
import ResortView from '../views/ResortView.vue'
import GaleriaView from '../views/GaleriaView.vue'
import ReservasView from '../views/ReservasView.vue'
import PrevisaoView from '../views/PrevisaoView.vue'

const routes = [
  { path: '/', component: InicioView },
  { path: '/resort', component: ResortView },
  { path: '/galeria', component: GaleriaView },
  { path: '/reservas', component: ReservasView },
  { path: '/previsao', component: PrevisaoView }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    return savedPosition ?? { top: 0 }
  }
})

export default router