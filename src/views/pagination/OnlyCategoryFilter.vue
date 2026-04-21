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
  { id: 12, name: 'Айпод', category: 'Электроника' },
  { id: 13, name: 'Джинсы', category: 'Одежда' },
  { id: 14, name: 'Эспандер', category: 'Спорт' },
  { id: 15, name: 'Набор посуды', category: 'Дом' },
  { id: 16, name: 'Смарт-часы', category: 'Электроника' },
  { id: 17, name: 'Кошелек', category: 'Аксессуары' },
  { id: 18, name: 'Кроссовки', category: 'Спорт' },
  { id: 19, name: 'Шторы', category: 'Дом' },
  { id: 20, name: 'Планшет', category: 'Электроника' }
])

let selectedCategory = ref('Электроника') 
let checkCategoryFilter = ref(false)

const changeGoods = () => {
  goods.value.splice(0, 17)
}

setTimeout(changeGoods, 2000)

const allCategories = computed(() => {
  console.log('allCategories[computed]')
  return [...new Set(goods.value.map(item => item.category))]
})

const filterGoods = computed(() => {
  console.log('filterGoods[computed]')
  return checkCategoryFilter.value ? goods.value.filter(good => good.category === selectedCategory.value) : goods.value
})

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
      <div v-for="item in filterGoods" :key="item.id" class="list-item">
        <span class="item-id">#{{ item.id }}</span>
        <span class="item-name">{{ item.name }}</span>
        <span class="item-category">{{ item.category }}</span>
      </div>
    </div>

  </div>
</template>


<style scoped>
.checkbox-category {
  margin-left: 15px;
}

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