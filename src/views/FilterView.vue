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
    
    <div class="stats-info">
      <p>Найдено: {{ filteredItems.length }} из {{ items.length }}</p>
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
import { ref, computed, onMounted } from 'vue'

const searchQuery = ref('')
const items = ref([])

// Имитация загрузки данных
onMounted(() => {
  items.value = [
    { id: 1, name: 'Иван Петров', category: 'Разработка' },
    { id: 2, name: 'Мария Сидорова', category: 'Дизайн' },
    { id: 3, name: 'Алексей Иванов', category: 'Маркетинг' },
    { id: 4, name: 'Елена Смирнова', category: 'Разработка' },
    { id: 5, name: 'Дмитрий Козлов', category: 'Аналитика' },
    { id: 6, name: 'Анна Морозова', category: 'Дизайн' },
    { id: 7, name: 'Сергей Волков', category: 'Разработка' },
    { id: 8, name: 'Татьяна Лебедева', category: 'Маркетинг' }
  ]
})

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
  margin-bottom: 15px;
}

.stats-info {
  margin-bottom: 15px;
  color: #666;
  font-size: 0.9rem;
}

.item {
  padding: 12px;
  border-bottom: 1px solid #f0f0f0;
  transition: background 0.2s;
}

.item:hover {
  background: #f8f9fa;
}

.empty {
  text-align: center;
  padding: 40px;
  color: #999;
}
</style>