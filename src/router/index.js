import { createRouter, createWebHistory } from 'vue-router'
import FilterView from '../views/FilterView.vue'
import CalculatorView from '../views/CalculatorView.vue'
import PaginationView from '../views/PaginationView.vue'

const routes = [
  {
    path: '/',
    redirect: '/filter'  // Перенаправляем на фильтрацию по умолчанию
  },
  {
    path: '/filter',
    name: 'Filter',
    component: FilterView,
    meta: { title: 'Фильтрация', icon: '🔍' }
  },
  {
    path: '/calculator',
    name: 'Calculator',
    component: CalculatorView,
    meta: { title: 'Калькулятор', icon: '📊' }
  },
  {
    path: '/pagination',
    name: 'Pagination',
    component: PaginationView,
    meta: { title: 'Пагинация', icon: '📄' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Установка заголовка страницы
router.beforeEach((to, from, next) => {
  document.title = `${to.meta.title} | Task Manager`
  next()
})

export default router