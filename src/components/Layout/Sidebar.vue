<template>
  <aside class="sidebar">
    <div class="logo">
      <h2>📋 Task Manager</h2>
    </div>
    
    <nav class="nav-menu">
      <!-- Обычная ссылка с router-link -->
      <router-link to="/filter" class="nav-item" active-class="active">
        <span class="icon">🔍</span>
        <span>Фильтрация</span>
      </router-link>
      
      <!-- Выпадающий список с вложенными router-link -->
      <div class="dropdown">
        <div class="dropdown-header" @click="toggleDropdown">
          <span class="icon">📊</span>
          <span>Расчеты</span>
          <span class="arrow">{{ isOpen ? '▲' : '▼' }}</span>
        </div>
        <div class="dropdown-menu" v-show="isOpen">
          <router-link 
            to="/calculator" 
            class="dropdown-item"
            active-class="active"
          >
            Калькулятор
          </router-link>
          <!-- Можно добавить дополнительные страницы расчетов -->
          <router-link 
            to="/stats" 
            class="dropdown-item"
            active-class="active"
            v-if="false"
          >
            Статистика
          </router-link>
        </div>
      </div>
      
      <router-link to="/pagination" class="nav-item" active-class="active">
        <span class="icon">📄</span>
        <span>Пагинация</span>
      </router-link>
    </nav>
  </aside>
</template>

<script setup>
import { ref } from 'vue'

const isOpen = ref(false)

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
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

/* Стили для router-link */
.nav-item {
  padding: 15px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1rem;
  text-decoration: none;
  color: white;
}

.nav-item:hover {
  background: rgba(255,255,255,0.1);
  padding-left: 25px;
}

.nav-item.active {
  background: rgba(255,255,255,0.2);
  border-left: 4px solid white;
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
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;
  text-decoration: none;
  color: white;
}

.dropdown-item:hover {
  background: rgba(255,255,255,0.1);
  padding-left: 55px;
}

.dropdown-item.active {
  background: rgba(255,255,255,0.2);
  border-left: 4px solid white;
}

.icon {
  font-size: 1.2rem;
}
</style>