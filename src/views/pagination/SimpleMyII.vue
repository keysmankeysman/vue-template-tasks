<script setup>
import { ref, computed, watch } from 'vue'

const goods = ref([
  { id: 1, name: 'Смартфон', category: 'Электроника' },
  { id: 2, name: 'Чехол для телефона', category: 'Аксессуары' },
  { id: 3, name: 'Футболка хлопок', category: 'Одежда' },
  { id: 4, name: 'Коврик для йоги', category: 'Спорт' },
  { id: 5, name: 'Настольная лампа', category: 'Дом' },
  { id: 6, name: 'Ноутбук', category: 'Электроника' },
  { id: 7, name: 'Кожаный ремень', category: 'Аксессуары' },
  { id: 8, name: 'Худи', category: 'Одежда' },
  { id: 9, name: 'Гантели 5кг', category: 'Спорт' },
  { id: 10, name: 'Подушка', category: 'Дом' },
  { id: 11, name: 'Наушники', category: 'Электроника' },
  { id: 12, name: 'Солнцезащитные очки', category: 'Аксессуары' },
  { id: 13, name: 'Джинсы', category: 'Одежда' },
  { id: 14, name: 'Эспандер', category: 'Спорт' },
  { id: 15, name: 'Набор посуды', category: 'Дом' },
  { id: 16, name: 'Смарт-часы', category: 'Электроника' },
  { id: 17, name: 'Кошелек', category: 'Аксессуары' },
  { id: 18, name: 'Кроссовки', category: 'Спорт' },
  { id: 19, name: 'Шторы', category: 'Дом' },
  { id: 20, name: 'Планшет', category: 'Электроника' },
  { id: 21, name: 'Ремешок для часов', category: 'Аксессуары' },
  { id: 22, name: 'Свитшот', category: 'Одежда' },
  { id: 23, name: 'Скакалка', category: 'Спорт' },
  { id: 24, name: 'Плед', category: 'Дом' },
  { id: 25, name: 'Внешний аккумулятор', category: 'Электроника' },
  { id: 26, name: 'Зонт', category: 'Аксессуары' },
  { id: 27, name: 'Платье', category: 'Одежда' },
  { id: 28, name: 'Фитбол', category: 'Спорт' },
  { id: 29, name: 'Игровая мышь', category: 'Электроника' },
  { id: 30, name: 'Сумка для ноутбука', category: 'Аксессуары' },
  { id: 31, name: 'Куртка-ветровка', category: 'Одежда' },
  { id: 32, name: 'Турник дверной', category: 'Спорт' }
])

const currentPage = ref(1)
const itemsPerPage = ref(5)
const selectedCategory = ref('Электроника') 
const checkCategoryFilter = ref(false)

// 1. Получаем список всех уникальных категорий
const allCategories = computed(() => {
  return [...new Set(goods.value.map(item => item.category))]
})

// 2. Фильтруем основной массив (но пока без обрезки по страницам)
const baseFilteredGoods = computed(() => {
  if (!checkCategoryFilter.value) return goods.value
  return goods.value.filter(good => good.category === selectedCategory.value)
})

// 3. Считаем количество страниц на основе отфильтрованного списка
const paginationNumbers = computed(() => {
  return Math.ceil(baseFilteredGoods.value.length / itemsPerPage.value)
})

// 4. Берем только часть данных для текущей страницы
const paginatedGoods = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return baseFilteredGoods.value.slice(start, end)
})

// 5. Финальная сортировка отображаемых товаров
const sortedGoods = computed(() => {
  // localeCompare нужен для корректной сортировки строк
  return [...paginatedGoods.value].sort((a, b) => a.category.localeCompare(b.category))
})

// Сбрасываем на 1 страницу при изменении фильтров или кол-ва элементов на странице
watch([checkCategoryFilter, selectedCategory, itemsPerPage], () => {
  currentPage.value = 1
})

const moveToPage = (page) => {
  currentPage.value = page
}

const arrowNavigation = (direction) => {
  if (direction === 'next' && currentPage.value < paginationNumbers.value) {
    currentPage.value++
  } else if (direction === 'back' && currentPage.value > 1) {
    currentPage.value--
  }
}
</script>

<template>
  <div class="pagination-container">
    <h2>Список товаров</h2>

    <div class="filter-section">
      <select v-model="selectedCategory" :disabled="!checkCategoryFilter" class="per-page-select">
        <option :value="cat" v-for="cat in allCategories" :key="cat">{{ cat }}</option>
      </select>

      <label>
        Включить фильтр по категориям
        <input v-model="checkCategoryFilter" class="checkbox-category" type="checkbox">
      </label>
    </div>

    <div class="items-list">
      <div v-for="item in sortedGoods" :key="item.id" class="list-item">
        <span class="item-id">#{{ item.id }}</span>
        <span class="item-name">{{ item.name }}</span>
        <span class="item-category">{{ item.category }}</span>
      </div>
      <div v-if="sortedGoods.length === 0" class="no-data">Товары не найдены</div>
    </div>

    <div class="pagination-controls">
      <button @click="arrowNavigation('back')" :disabled="currentPage === 1" class="nav-btn">
        &laquo; Назад
      </button>

      <div class="page-numbers">
        <button 
          v-for="page in paginationNumbers" 
          :key="page"
          @click="moveToPage(page)"
          :class="{ active: currentPage === page }"
        >
          {{ page }}
        </button>
      </div>

      <button @click="arrowNavigation('next')" :disabled="currentPage === paginationNumbers" class="nav-btn">
        Вперед &raquo;
      </button>
    </div>

    <div class="footer-controls">
      <select v-model="itemsPerPage" class="per-page-select">
        <option :value="5">5 товаров</option>
        <option :value="10">10 товаров</option>
        <option :value="20">20 товаров</option>
        <option :value="goods.length">Все</option>
      </select>
      
      <p class="info">Страница {{ currentPage }} из {{ paginationNumbers || 1 }}</p>
    </div>
  </div>
</template>

<style scoped>
.pagination-container {
  max-width: 620px;
  margin: 2rem auto;
  font-family: system-ui, -apple-system, sans-serif;
}

.filter-section {
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.checkbox-category {
  cursor: pointer;
}

.items-list {
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 20px;
  min-height: 250px;
  background: #fafafa;
}

.list-item {
  display: flex;
  padding: 12px 16px;
  border-bottom: 1px solid #eee;
  background: white;
  align-items: center;
}

.no-data {
  padding: 40px;
  text-align: center;
  color: #888;
}

.item-id { 
  color: #888; 
  width: 40px;
  font-size: 0.85rem;
}
.item-name { flex: 1; font-weight: 500; }
.item-category {
  color: #666;
  font-size: 0.75rem;
  background: #f0f0f0;
  padding: 4px 10px;
  border-radius: 12px;
  white-space: nowrap;
}

.pagination-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.page-numbers {
  display: flex;
  gap: 5px;
}

button {
  min-width: 40px;
  height: 40px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

button.active {
  background: #42b883;
  color: white;
  border-color: #42b883;
}

.nav-btn {
  padding: 0 15px;
  width: auto;
  color: #42b883;
  font-weight: bold;
}

.footer-controls {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 20px;
}

.per-page-select {
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;
}

.info {
  color: #888;
  margin-top: 10px;
  font-size: 0.9rem;
}
</style>