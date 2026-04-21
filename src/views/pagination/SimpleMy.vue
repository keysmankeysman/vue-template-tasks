<script setup>
import { ref, computed } from 'vue'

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
  { id: 29, name: 'Ваза для цветов', category: 'Дом' },
  { id: 30, name: 'Игровая мышь', category: 'Электроника' },
  { id: 31, name: 'Сумка для ноутбука', category: 'Аксессуары' },
  { id: 32, name: 'Куртка-ветровка', category: 'Одежда' },
  { id: 33, name: 'Турник дверной', category: 'Спорт' }
])

let currentPage = ref(1)
let itemsPerPage = ref(5)
let filterLengthGoodsToCategory = ref(1)

let selectedCategory = ref('Электроника') 
let checkCategoryFilter = ref(false)


const allCategories = computed(() => {
  return [...new Set(goods.value.map(item => item.category))]
})

const paginationNumbers = computed(() => {
  const length = goods.value.length
  return checkCategoryFilter.value ? Math.ceil(filterLengthGoodsToCategory.value / itemsPerPage.value) : Math.ceil(length / itemsPerPage.value)
})

const filterGoods = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  const filterToCategory = goods.value.filter(good => good.category === selectedCategory.value).slice(start, end)

  checkCategoryFilter.value ? filterLengthGoodsToCategory.value = filterToCategory.length : filterLengthGoodsToCategory.value = goods.value.slice(start, end).length 
  return checkCategoryFilter.value ? filterToCategory : goods.value.slice(start, end) 
})
const sortedGoods = computed(() => {
  return [...filterGoods.value].sort((a, b) => a.category - b.category)
})

const moveToPage = (page) => {
  currentPage.value = page
}

const arrowNavigation = (direction) => {
  if (direction === 'next') {
    if (currentPage.value < paginationNumbers.value) {
      currentPage.value++
    }
  } else {
    if (currentPage.value > 1) {
      currentPage.value--
    }
  }
}

</script>



<template>
  <div class="pagination-container">
    <h2>Список товаров</h2>

    <select v-model="selectedCategory" :disabled="!checkCategoryFilter" class="per-page-select">
      <option :value="cat" v-for="cat in allCategories" :key="cat">{{ cat }}</option>
    </select>

    Включить фильтр по категориям
    <input v-model="checkCategoryFilter" class="checkbox-category" type="checkbox">


    <div class="items-list">
      <div v-for="item in sortedGoods" :key="item.id" class="list-item">
        <span class="item-id">#{{ item.id }}</span>
        <span class="item-name">{{ item.name }}</span>
        <span class="item-category">{{ item.category }}</span>
      </div>
    </div>

    <div class="pagination-controls">
      <button 
        @click="arrowNavigation('back')" 
        class="nav-btn"
      >
        &laquo; Назад
      </button>

      <div class="page-numbers" v-for="page in paginationNumbers" :key="page">
        <button 
          @click="moveToPage(page)"
          :class="{ active: currentPage === page }"
        >
          {{ page }}
        </button>
      </div>

      <button 
        @click="arrowNavigation('next')" 
        class="nav-btn"
      >
        Вперед &raquo;
      </button>
    </div>

    <select v-model="itemsPerPage" class="per-page-select">
      <option :value="5">5 товаров</option>
      <option :value="10">10 товаров</option>
      <option :value="20">Все</option>
    </select>
    
    <p class="info">Страница 1 из 4 (моковые поправить)</p>
  </div>
</template>


<style scoped>
.pagination-container {
  max-width: 620px;
  margin: 2rem auto;
  font-family: system-ui, -apple-system, sans-serif;
}

.checkbox-category {
  margin-left: 15px;
}

.items-list {
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 20px;
  min-height: 250px; 
}

.list-item {
  display: flex;
  padding: 12px 16px;
  border-bottom: 1px solid #eee;
  background: white;
  position: relative;
}

.item-id { 
  color: #888; 
  width: 40px;
}
.item-name { flex: 1; font-weight: 500; }
.item-category {
  color: #666;
  font-size: 0.9rem;
  background: #f0f0f0;
  padding: 2px 8px;
  border-radius: 12px;
  position: absolute;
  right: 12px;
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

.per-page-select {
  margin-top: 10px;
  margin-bottom: 10px;
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;
}

.info {
  text-align: center;
  color: #888;
  margin-top: 15px;
}
</style>