<script setup>
import { ref, computed } from 'vue'

const numbers = ref([...Array(10000).keys()]) // 10000 чисел

// ТЯЖЕЛОЕ вычисление - поиск простых чисел
// Без computed будет вычисляться при каждом рендере!
const primeNumbers = computed(() => {
  console.log('Вычисление простых чисел...')
  
  const isPrime = num => {
    for(let i = 2; i <= Math.sqrt(num); i++) {
      if(num % i === 0) return false
    }
    return num > 1
  }
  
  return numbers.value.filter(isPrime)
})

// Результат будет закэширован!
// Если numbers не меняется, повторного вычисления не будет
</script>
<template>
  <div class="math-container">
    <header class="header">
      <h1>Математический фильтр</h1>
      <p class="subtitle">Поиск простых чисел в диапазоне 0 - 9,999</p>
    </header>

    <!-- Панель управления -->
    <div class="stats-panel">
      <div class="stat-card">
        <span class="stat-value">{{ numbers.length }}</span>
        <span class="stat-label">Всего чисел</span>
      </div>
      <div class="stat-card accent">
        <span class="stat-value">{{ primeNumbers.length }}</span>
        <span class="stat-label">Простых чисел</span>
      </div>
      <div class="stat-card info">
        <span class="stat-label">Статус кэша</span>
        <span class="status-badge">Закэшировано</span>
      </div>
    </div>

    <!-- Область вывода -->
    <div class="results-area">
      <div class="scroll-box">
        <div class="numbers-grid">
          <div 
            v-for="num in primeNumbers" 
            :key="num" 
            class="number-badge"
          >
            {{ num }}
          </div>
        </div>
      </div>
      <p class="footer-note">
        * Откройте консоль (F12), чтобы убедиться, что вычисление происходит только один раз.
      </p>
    </div>
  </div>
</template>

<style scoped>
.math-container {
  max-width: 800px;
  margin: 2rem auto;
  padding: 0 1rem;
  font-family: 'Segoe UI', system-ui, sans-serif;
  color: #2c3e50;
}

.header {
  text-align: center;
  margin-bottom: 2rem;
}

.subtitle {
  color: #f8f9fa;
}

/* Панель со статистикой */
.stats-panel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 1px solid #eee;
}

.stat-value {
  font-size: 1.8rem;
  font-weight: bold;
  color: #42b883;
}

.stat-label {
  font-size: 0.9rem;
  color: #7f8c8d;
  margin-top: 5px;
}

.accent {
  background: #e6f7f0;
  border-color: #42b883;
}

.status-badge {
  margin-top: 8px;
  background: #3498db;
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
}

/* Сетка чисел */
.results-area {
  background: white;
  border: 1px solid #eee;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
}

.scroll-box {
  max-height: 400px;
  overflow-y: auto;
  padding: 10px;
  border: 1px inset #f1f1f1;
  border-radius: 8px;
  background: #fafafa;
}

.numbers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(60px, 1fr));
  gap: 8px;
}

.number-badge {
  background: white;
  border: 1px solid #dcdde1;
  border-radius: 6px;
  padding: 8px 4px;
  text-align: center;
  font-size: 0.9rem;
  font-weight: 500;
  transition: transform 0.2s, border-color 0.2s;
}

.number-badge:hover {
  border-color: #42b883;
  transform: translateY(-2px);
  box-shadow: 0 2px 8px rgba(66, 184, 131, 0.2);
}

.footer-note {
  font-size: 0.8rem;
  color: #95a5a6;
  margin-top: 1.5rem;
  text-align: center;
}

/* Стилизация скроллбара */
.scroll-box::-webkit-scrollbar {
  width: 6px;
}
.scroll-box::-webkit-scrollbar-thumb {
  background: #ccc;
  border-radius: 10px;
}
</style>