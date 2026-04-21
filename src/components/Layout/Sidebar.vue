<template>
  <aside class="sidebar">
    <div class="logo">
      <h2>📋 Task Manager</h2>
    </div>
    
    <nav class="nav-menu">
      <div class="nav-item" @click="selectTask('filter')">
        <span class="icon">🔍</span>
        <span>Фильтрация</span>
      </div>
      
      <!-- Выпадающий список -->
      <div class="dropdown">
        <div class="dropdown-header" @click="toggleDropdown">
          <span class="icon">📊</span>
          <span>Расчеты</span>
          <span class="arrow">{{ isOpen ? '▲' : '▼' }}</span>
        </div>
        <div class="dropdown-menu" v-show="isOpen">
          <div class="dropdown-item" @click="selectTask('calculator')">
            Калькулятор
          </div>
          <div class="dropdown-item" @click="selectTask('stats')">
            Статистика
          </div>
        </div>
      </div>
      
      <div class="nav-item" @click="selectTask('pagination')">
        <span class="icon">📄</span>
        <span>Пагинация</span>
      </div>
    </nav>
  </aside>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['taskSelected'])
const isOpen = ref(false)

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}

const selectTask = (task) => {
  emit('taskSelected', task)
  // Закрываем дропдаун после выбора (опционально)
  // isOpen.value = false
}
</script>

<style scoped>
.sidebar {
  width: 280px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  flex-direction: column;
  box-shadow: 2px 0 10px rgba(0,0,0,0.1);
}

.logo {
  padding: 30px 20px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.logo h2 {
  font-size: 1.3rem;
  font-weight: 600;
}

.nav-menu {
  flex: 1;
  padding: 20px 0;
}

.nav-item {
  padding: 15px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1rem;
}

.nav-item:hover {
  background: rgba(255,255,255,0.1);
  padding-left: 25px;
}

.dropdown {
  margin: 5px 0;
}

.dropdown-header {
  padding: 15px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.dropdown-header:hover {
  background: rgba(255,255,255,0.1);
}

.arrow {
  margin-left: auto;
  font-size: 0.8rem;
}

.dropdown-menu {
  background: rgba(0,0,0,0.2);
  padding-left: 20px;
}

.dropdown-item {
  padding: 12px 20px 12px 48px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;
}

.dropdown-item:hover {
  background: rgba(255,255,255,0.1);
  padding-left: 55px;
}

.icon {
  font-size: 1.2rem;
}
</style>