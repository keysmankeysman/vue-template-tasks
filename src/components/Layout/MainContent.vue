<template>
  <div class="content-wrapper">
    <transition name="fade" mode="out-in">
      <FilterTasks v-if="taskType === 'filter'" />
      <Calculator v-else-if="taskType === 'calculator'" />
      <PaginationTable v-else-if="taskType === 'pagination'" />
      <div v-else class="placeholder">
        <h2>Выберите задачу из меню</h2>
      </div>
    </transition>
  </div>
</template>

<script setup>
import FilterTasks from '../Tasks/FilterTasks.vue'
import Calculator from '../Tasks/Calculator.vue'
import PaginationTable from '../Tasks/PaginationTable.vue'

defineProps({
  taskType: {
    type: String,
    default: 'filter'
  }
})
</script>

<style scoped>
.content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.placeholder {
  text-align: center;
  padding: 50px;
  color: #666;
}
</style>