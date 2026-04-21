<template>
  <div class="app">

    <button @click="setFilter('all')">фильтр all</button>
    <button @click="setFilter('completed')">фильтр completed</button>
    <button @click="setFilter('active')">фильтр active</button>

    <ul class="todo-list">
      <li 
        v-for="todo in filteredTodos" 
        :key="todo.id"
        class="todo-item"
      >
        <input 
          type="checkbox" 
          v-model="todo.completed"
          class="checkbox"
        >
        <span class="todo-text">{{ todo.text }}</span>
      </li>
    </ul>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

let filter = ref('all')

const setFilter = (f) => {
  filter.value = f
}

const filteredTodos = computed(() => {
  console.log('filteredTodos')
  switch (filter.value) {
    case 'active':
      return todos.value.filter(todo => !todo.completed)
    case 'completed':
      return todos.value.filter(todo => todo.completed)
    default:
      return todos.value
  }
})

const todos = ref([
  {
    id: 1,
    text: 'Выбросить мусор',
    completed: false,
    createdAt: new Date()
  },
  {
    id: 2,
    text: 'Написать формат',
    completed: false,
    createdAt: new Date()
  },
  {
    id: 3,
    text: 'Прибраться в комнате',
    completed: false,
    createdAt: new Date()
  },
  {
    id: 4,
    text: 'Сходить в магазин',
    completed: false,
    createdAt: new Date()
  },
])


setTimeout(() => {
  todos.value[0].text = 'Не ну это пиздец'
  todos.value.splice(1, 2) 
}, 1500)

</script>

<style scoped>

.todo-item {
  list-style: none;
}

</style>