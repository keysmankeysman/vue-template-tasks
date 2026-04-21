<script setup>
import { ref, computed } from 'vue'

const users = ref([
  { id: 1, name: 'Анна', age: 25, active: true },
  { id: 2, name: 'Иван', age: 30, active: false },
  { id: 3, name: 'Мария', age: 22, active: true }
])

const searchQuery = ref('')
const showOnlyActive = ref(false)

const filteredUsers = computed(() => {
  return users.value.filter(user => {
    const matchesSearch = user.name.toLowerCase()
      .includes(searchQuery.value.toLowerCase())
    const matchesActive = !showOnlyActive.value || user.active
    return matchesSearch && matchesActive
  })
})

const sortedUsers = computed(() => {
  return [...filteredUsers.value].sort((a, b) => a.age - b.age)
})

const userStats = computed(() => {
  const activeCount = users.value.filter(u => u.active).length
  const avgAge = users.value.reduce((sum, u) => sum + u.age, 0) / users.value.length
  return { activeCount, avgAge: avgAge.toFixed(1) }
})

</script>

<template>
  <div>
    <input type="text" v-model="searchQuery">
    <input type="checkbox" v-model="showOnlyActive">
  </div>

  <ul class="todo-list">
    <li 
      v-for="todo in sortedUsers" 
      :key="todo.id"
      class="todo-item"
    >
      <input 
        type="checkbox" 
        v-model="todo.active"
        class="checkbox"
      >
      <span class="todo-text">{{ todo.name }}</span>
      <span class="todo-text">{{ todo.age }}</span>
    </li>
  </ul>

  <div>
    filteredUsers: {{ filteredUsers }}
    sortedUsers: {{ sortedUsers }}
    <span style="color: white;">userStats: {{ userStats }}</span>
    
  </div>
</template>

<style>

/* Обычное состояние */
input[type="text"] {
  border: 1px solid #ccc;
  padding: 10px;
  border-radius: 5px;
  outline: none; /* Убираем стандартное свечение */
}

/* При фокусе (клике) */
input[type="text"]:focus {
  border-color: #007bff;
  box-shadow: 0 0 5px rgba(0, 123, 255, 0.5);
}

/* При наведении */
input[type="text"]:hover {
  border-color: #888;
}

/* Заблокированное поле */
input[type="text"]:disabled {
  background-color: #f0f0f0;
  cursor: not-allowed;
}

/* Стилизация плейсхолдера */
input::placeholder {
  color: #aaa;
  font-style: italic;
}

/* Скрыть стандартный */
input[type="checkbox"] {
  appearance: none;
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  border: 2px solid #555;
  border-radius: 4px;
  position: relative;
  cursor: pointer;
}

/* Стиль при выбранном состоянии */
input[type="checkbox"]:checked {
  background-color: #4b83fc;
  border-color: #4b83fc;
}

/* Галочка */
input[type="checkbox"]:checked::after {
  content: '';
  position: absolute;
  left: 6px;
  top: 2px;
  width: 5px;
  height: 10px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.app {
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  padding: 30px;
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
  font-weight: 600;
}

.add-todo {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
}

.todo-input {
  flex: 1;
  padding: 12px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 16px;
  transition: all 0.3s;
}

.todo-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.add-btn {
  background: #667eea;
  color: white;
  border: none;
  border-radius: 10px;
  padding: 0 25px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.add-btn:hover {
  background: #5a67d8;
  transform: translateY(-1px);
}

.todo-list {
  list-style: none;
  margin-bottom: 25px;
}

.todo-item {
  display: flex;
  align-items: center;
  padding: 15px;
  margin-bottom: 10px;
  background: #f8f9fa;
  border-radius: 10px;
  transition: all 0.3s;
  animation: slideIn 0.3s ease-out;
}

.todo-item:hover {
  background: #e9ecef;
  transform: translateX(5px);
}

.todo-item.completed {
  opacity: 0.7;
}

.checkbox {
  width: 20px;
  height: 20px;
  margin-right: 15px;
  cursor: pointer;
}

.todo-text {
  flex: 1;
  font-size: 16px;
  transition: all 0.3s;
}

.todo-item.completed .todo-text {
  text-decoration: line-through;
  color: #6c757d;
}

.delete-btn {
  background: #ff6b6b;
  color: white;
  border: none;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  opacity: 0;
}

.todo-item:hover .delete-btn {
  opacity: 1;
}

.delete-btn:hover {
  background: #ff5252;
  transform: scale(1.1);
}

.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20px;
  border-top: 1px solid #e0e0e0;
}

.filters {
  display: flex;
  gap: 10px;
}

.filters button {
  background: none;
  border: 2px solid transparent;
  padding: 8px 15px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
  color: #666;
}

.filters button:hover {
  background: #f0f0f0;
}

.filters button.active {
  background: #667eea;
  color: white;
  border-color: #667eea;
}

.clear-btn {
  background: #ff6b6b;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.clear-btn:hover {
  background: #ff5252;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Адаптивность */
@media (max-width: 600px) {
  .app {
    padding: 20px;
  }
  
  .footer {
    flex-direction: column;
    gap: 15px;
  }
  
  .filters {
    flex-wrap: wrap;
    justify-content: center;
  }
}
</style>