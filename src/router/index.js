import { createRouter, createWebHistory } from 'vue-router'
import Test from '../views/Test.vue'

import SimpleFilter from '../views/filters/SimpleFilter.vue'

// теория
import SimpleRecounting from '../views/theory/SimpleRecounting.vue'
import ArrayRecounting from '../views/theory/ArrayRecounting.vue'
import ArrayRecountingII from '../views/theory/ArrayRecountingII.vue'
import ArrayObjectsRecounting from '../views/theory/ArrayObjectsRecounting.vue'

import FilterToString from '../views/filters/FilterToString.vue'
import ExampleFormatter from '../views/ExampleFormatter.vue'
import ExampleCheckValidateForm from '../views/ExampleCheckValidateForm.vue'
import ExampleCalculateCart from '../views/ExampleCalculateCart.vue'

import PaginationRouterView from '../views/pagination/RouterView.vue'
import FiltersRouterView from '../views/filters/RouterView.vue'

// пагинация
import Main from '../views/pagination/Main.vue'
import MainRepeat from '../views/pagination/MainRepeat.vue'
import SimpleMy from '../views/pagination/SimpleMy.vue'
import SimpleMyII from '../views/pagination/SimpleMyII.vue'
import OnlyCategoryFilter from '../views/pagination/OnlyCategoryFilter.vue'

import ExampleHardObjectState from '../views/ExampleHardObjectState.vue'
import ExampleCash from '../views/ExampleCash.vue'

const routes = [
  { path: '/test', component: Test },

  { path: '/recounting-variables', component: SimpleRecounting },
  { path: '/recounting-array', component: ArrayRecounting },
  { path: '/recounting-array-ii', component: ArrayRecountingII },
  { path: '/recounting-array-objects', component: ArrayObjectsRecounting },

  { 
    path: '/filters', 
    component: FiltersRouterView, 
    children: [
      { path: '', component: SimpleFilter },
      { path: '/filters-simple', component: FilterToString },
      { path: '/filters-to-string', component: FilterToString },
    ]
  },
  { path: '/example-2-formatter', component: ExampleFormatter },
  { path: '/example-3-check-validate-form', component: ExampleCheckValidateForm },
  { path: '/example-4-calculate-cart', component: ExampleCalculateCart },
  
  { 
    path: '/pagination', 
    component: PaginationRouterView, // Используем RouterView для отображения детей
    children: [
      { path: '', component: Main },
      { path: 'repeat', component: MainRepeat },
      { path: 'simple-my', component: SimpleMy },
      { path: 'simple-my-ii', component: SimpleMyII },
      { path: 'filter-category-only', component: OnlyCategoryFilter },
    ]
  },
  
  { path: '/example-6-hard-object-state', component: ExampleHardObjectState },
  { path: '/example-7-cash', component: ExampleCash },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router