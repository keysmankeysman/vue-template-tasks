<!-- App.vue -->
<template>
  <div class="app-container">
    <!-- Левая навигация -->
    <Sidebar @task-selected="selectedTask = $event" />
    
    <!-- Правая область -->
    <main class="main-content">
      <MainContent :task-type="selectedTask" />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Sidebar from './components/Layout/Sidebar.vue'
import MainContent from './components/Layout/MainContent.vue'

const selectedTask = ref('filter') // По умолчанию показываем фильтрацию
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #f0f2f5;
}

.app-container {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background: #f8f9fa;
}
</style>