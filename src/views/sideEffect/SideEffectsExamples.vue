<script setup>
import { ref, computed } from 'vue'


// Пример 1 - Изменение счетчика обновлений

// ❌ с эффектом 
// computed меняет внешнюю переменную count. Приводит к бесконечному циклу, если count используется в шаблоне
const double1 = computed(() => {
  updateCount.value++ // Эффект: меняем внешнее состояние
  return count.value * 2
})

// ✅ Без эффекта
// Используем watch для логирования изменений
const double2 = computed(() => count.value * 2)
watch(double2, () => updateCount.value++)


// Пример 2 - Отправка запроса на сервер (API)

// ❌ С эффектом: Прямо внутри вычислений запускается сетевой запрос
const user = computed(() => {
  fetch(`/api/user/${id.value}`).then(...) // Эффект: сетевой запрос
  return "Загрузка..."
})

// ✅ Без эффекта: computed только готовит URL, а запрос делает watch или watchEffect.
const apiUrl = computed(() => `/api/user/${id.value}`)
watch(apiUrl, (url) => { /* fetch(url)... */ })


// Пример 3 - Изменение оригинального массива (Мутация)

// ❌ С эффектом: Сортировка через .sort() меняет исходный ref, что вызывает повторный вызов и хаос
const sortedList = computed(() => {
  return goods.value.sort() // Эффект: мутация исходного массива
})


// ✅ Без эффекта: Создаем копию перед обработкой
const sortedList = computed(() => {
  return [...goods.value].sort() // Чисто: оригинал не тронут
})



</script>

<template>
  <div class="goods-container">

  </div>
</template>

