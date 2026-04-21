<template>
  <div class="task-card">
    <h2>🔍 Фильтрация данных</h2>
    
    <div class="search-box">
      <input 
        type="text" 
        v-model="searchQuery" 
        placeholder="Поиск по имени..."
        class="search-input"
      />
    </div>
    
    <div class="items-list">
      <div 
        v-for="item in filteredItems" 
        :key="item.id" 
        class="item"
      >
        <strong>{{ item.name }}</strong> - {{ item.category }}
      </div>
      <div v-if="filteredItems.length === 0" class="empty">
        Ничего не найдено
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const searchQuery = ref('')

const items = ref([
  { id: 1, name: 'Иван Петров', category: 'Разработка' },
  { id: 2, name: 'Мария Сидорова', category: 'Дизайн' },
  { id: 3, name: 'Алексей Иванов', category: 'Маркетинг' },
  { id: 4, name: 'Елена Смирнова', category: 'Разработка' },
  { id: 5, name: 'Дмитрий Козлов', category: 'Аналитика' }
])

const filteredItems = computed(() => {
  if (!searchQuery.value) return items.value
  return items.value.filter(item =>
    item.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})
</script>

<style scoped>
.task-card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.search-input {
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  margin-bottom: 20px;
}

.item {
  padding: 12px;
  border-bottom: 1px solid #f0f0f0;
}
</style>