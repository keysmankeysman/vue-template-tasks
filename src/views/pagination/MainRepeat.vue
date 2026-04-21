<template>
  <div class="pagination-container">
    <h2>Список товаров - простая пагинация по верстке повторяю логику</h2>

    <!-- Список элементов -->
    <div class="items-list">
      <div class="list-item" v-for="good in goods" :key="good.id">
        <span class="item-id">{{ good.id }}</span>
        <span class="item-name">{{ good.name }}</span>
        <span class="item-category">{{ good.category }}</span>
      </div>
    </div>

    <select v-model="itemsPerPage" class="per-page-select">
      <option :value="2">2 товара</option>
      <option :value="3">3 товара</option>
      <option :value="4">4 товара</option>
      <option :value="5">5 товаров</option>
      <option :value="8">8 товаров</option>
      <option :value="10">10 товаров</option>
      <option :value="20">20 товаров</option>
      <option :value="goods.length">Все</option>
    </select>

    <!-- Панель пагинации -->
    <div class="pagination-controls">
      <button 
        class="nav-btn"
      >
        &laquo; Назад
      </button>

      <div class="page-numbers" v-for="page in countPages" :key="page">
        <button>{{ page }}</button>
      </div>

      <button 
        class="nav-btn"
      >
        Вперед &raquo;
      </button>
    </div>
    
    <p class="info">Страница {{ currentPage }} из {{ countPages }}</p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

let itemsPerPage = ref(5)
let currentPage = ref(1)

const countPages = computed(() => {
  console.log('countPages[cmd]')
  const len = goods.value.length
  return Math.ceil(len / itemsPerPage.value)
})

const changeGoods = () => {
  // goods.value.splice(2) // удаление элементов - работает
  goods.value[3].name = 'Хуесосина'
  goods.value[1].category = 'Сам ты чехол'
}

setTimeout(changeGoods, 3000)


const goods = ref([
  { id: 1, name: 'Смартфон', category: 'Электроника' },
  { id: 2, name: 'Чехол для телефона', category: 'Аксессуары' },
  { id: 3, name: 'Футболка хлопок', category: 'Одежда' },
  { id: 4, name: 'Коврик для йоги', category: 'Спорт' },
  { id: 5, name: 'Настольная лампа', category: 'Дом' },
  { id: 6, name: 'Ноутбук', category: 'Электроника' },
  { id: 7, name: 'Кожаный ремень', category: 'Аксессуары' },
  { id: 8, name: 'Худи', category: 'Одежда' },
  // { id: 9, name: 'Гантели 5кг', category: 'Спорт' },
  // { id: 10, name: 'Подушка', category: 'Дом' },
  // { id: 11, name: 'Наушники', category: 'Электроника' },
  // { id: 12, name: 'Солнцезащитные очки', category: 'Аксессуары' },
  // { id: 13, name: 'Джинсы', category: 'Одежда' },
  // { id: 14, name: 'Эспандер', category: 'Спорт' },
  // { id: 15, name: 'Набор посуды', category: 'Дом' },
  // { id: 16, name: 'Смарт-часы', category: 'Электроника' },
  // { id: 17, name: 'Кошелек', category: 'Аксессуары' },
  // { id: 18, name: 'Кроссовки', category: 'Спорт' },
  // { id: 19, name: 'Шторы', category: 'Дом' },
  // { id: 20, name: 'Планшет', category: 'Электроника' },
  // { id: 21, name: 'Ремешок для часов', category: 'Аксессуары' },
  // { id: 22, name: 'Свитшот', category: 'Одежда' },
  // { id: 23, name: 'Скакалка', category: 'Спорт' },
  // { id: 24, name: 'Плед', category: 'Дом' },
  // { id: 25, name: 'Внешний аккумулятор', category: 'Электроника' },
  // { id: 26, name: 'Зонт', category: 'Аксессуары' },
  // { id: 27, name: 'Платье', category: 'Одежда' },
  // { id: 28, name: 'Фитбол', category: 'Спорт' },
  // { id: 29, name: 'Ваза для цветов', category: 'Дом' },
  // { id: 30, name: 'Игровая мышь', category: 'Электроника' },
  // { id: 31, name: 'Сумка для ноутбука', category: 'Аксессуары' },
  // { id: 32, name: 'Куртка-ветровка', category: 'Одежда' },
  // { id: 33, name: 'Турник дверной', category: 'Спорт' }
])

</script>

<style scoped>
.pagination-container {
  max-width: 600px;
  margin: 2rem auto;
  font-family: system-ui, -apple-system, sans-serif;
}

.items-list {
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 20px;
}

.list-item {
  display: flex;
  padding: 12px 16px;
  border-bottom: 1px solid #eee;
  background: white;
}

.list-item:last-child {
  border-bottom: none;
}

.item-id {
  color: #888;
  width: 40px;
}

.item-name {
  flex: 1;
  font-weight: 500;
}

.item-category {
  color: #666;
  font-size: 0.9rem;
  background: #f0f0f0;
  padding: 2px 8px;
  border-radius: 12px;
}

.pagination-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

.page-numbers {
  display: flex;
  gap: 5px;
  align-items: center;
}

button {
  padding: 8px 12px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

button:hover:not(:disabled) {
  background: #f5f5f5;
  border-color: #bbb;
}

button.active {
  background: #42b883;
  color: white;
  border-color: #42b883;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.nav-btn {
  font-weight: bold;
  color: #42b883;
}

.info {
  text-align: center;
  color: #888;
  font-size: 0.85rem;
  margin-top: 15px;
}

.per-page-select {
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;
}
</style>