<template>
  <div class="task-card">
    <h2>📄 Пагинация данных</h2>
    
    <table class="data-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Название</th>
          <th>Статус</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in paginatedData" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.title }}</td>
          <td>
            <span :class="'status ' + item.status">
              {{ item.status }}
            </span>
          </td>
        </tr>
      </tbody>
    </table>
    
    <div class="pagination">
      <button 
        @click="currentPage--" 
        :disabled="currentPage === 1"
      >
        ◀ Предыдущая
      </button>
      
      <span class="page-info">
        Страница {{ currentPage }} из {{ totalPages }}
      </span>
      
      <button 
        @click="currentPage++" 
        :disabled="currentPage === totalPages"
      >
        Следующая ▶
      </button>
    </div>
    
    <div class="items-per-page">
      <label>Показывать на странице:</label>
      <select v-model="itemsPerPage">
        <option :value="5">5</option>
        <option :value="10">10</option>
        <option :value="20">20</option>
      </select>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const currentPage = ref(1)
const itemsPerPage = ref(10)

// Генерируем тестовые данные
const allData = ref(
  Array.from({ length: 97 }, (_, i) => ({
    id: i + 1,
    title: `Элемент ${i + 1}`,
    status: ['активен', 'завершен', 'ожидает'][Math.floor(Math.random() * 3)]
  }))
)

const totalPages = computed(() => 
  Math.ceil(allData.value.length / itemsPerPage.value)
)

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return allData.value.slice(start, end)
})

// Сбрасываем страницу при изменении количества элементов
const itemsPerPageHandler = computed({
  get: () => itemsPerPage.value,
  set: (val) => {
    itemsPerPage.value = val
    currentPage.value = 1
  }
})
</script>

<style scoped>
.data-table {
  width: 100%;
  border-collapse: collapse;
  margin: 20px 0;
}

.data-table th,
.data-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e0e0e0;
}

.data-table th {
  background: #f7fafc;
  font-weight: 600;
}

.status {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.85rem;
}

.status.активен {
  background: #c6f6d5;
  color: #22543d;
}

.status.завершен {
  background: #fed7d7;
  color: #742a2a;
}

.status.ожидает {
  background: #feebc8;
  color: #7b341e;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin: 20px 0;
}

.pagination button {
  padding: 8px 16px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.pagination button:disabled {
  background: #cbd5e0;
  cursor: not-allowed;
}

.page-info {
  font-weight: 500;
}

.items-per-page {
  display: flex;
  align-items: center;
  gap: 10px;
  justify-content: flex-end;
}

.items-per-page select {
  padding: 6px;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}
</style>