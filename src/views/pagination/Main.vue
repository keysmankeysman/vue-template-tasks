<template>
  <div class="pagination-container">
    <h2>Список товаров - простая пагинация</h2>

    <!-- Список элементов -->
    <div class="items-list">
      <div v-for="item in paginatedItems" :key="item.id" class="list-item">
        <span class="item-id">#{{ item.id }}</span>
        <span class="item-name">{{ item.name }}</span>
        <span class="item-category">{{ item.category }}</span>
      </div>
    </div>

    <!-- Панель пагинации -->
    <div class="pagination-controls">
      <button 
        @click="currentPage--" 
        :disabled="!canGoPrev"
        class="nav-btn"
      >
        &laquo; Назад
      </button>

      <div class="page-numbers">
        <!-- Первая страница, если она не в видимых -->
        <button v-if="visiblePages[0] > 1" @click="currentPage = 1">1</button>
        <span v-if="visiblePages[0] > 2">...</span>

        <!-- Видимые номера страниц -->
        <button 
          v-for="page in visiblePages" 
          :key="page"
          @click="currentPage = page"
          :class="{ active: currentPage === page }"
        >
          {{ page }}
        </button>

        <!-- Последняя страница, если она не в видимых -->
        <span v-if="visiblePages[visiblePages.length - 1] < totalPages - 1">...</span>
        <button 
          v-if="visiblePages[visiblePages.length - 1] < totalPages" 
          @click="currentPage = totalPages"
        >
          {{ totalPages }}
        </button>
      </div>

      <button 
        @click="currentPage++" 
        :disabled="!canGoNext"
        class="nav-btn"
      >
        Вперед &raquo;
      </button>
    </div>
    
    <p class="info">Страница {{ currentPage }} из {{ totalPages }}</p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Заполняем массив 20 элементами
const items = ref(Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: `Товар №${i + 1}`,
  category: i % 2 === 0 ? 'Электроника' : 'Аксессуары'
})))

const currentPage = ref(1)
const itemsPerPage = ref(4) 

const totalPages = computed(() => Math.ceil(items.value.length / itemsPerPage.value))

const paginatedItems = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return items.value.slice(start, end)
})

const canGoPrev = computed(() => currentPage.value > 1)
const canGoNext = computed(() => currentPage.value < totalPages.value)

const visiblePages = computed(() => {
  const pages = []
  const maxVisible = 5
  let start = Math.max(1, currentPage.value - 2)
  let end = Math.min(totalPages.value, start + maxVisible - 1)
  
  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1)
  }
  
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  return pages
})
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
</style>