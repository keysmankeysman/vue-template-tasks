<template>
  <div class="task-card">
    <h2>📊 Калькулятор расчетов</h2>
    
    <div class="calculator">
      <div class="input-group">
        <label>Первое число:</label>
        <input type="number" v-model.number="num1" @keyup.enter="calculate" />
      </div>
      
      <div class="input-group">
        <label>Операция:</label>
        <select v-model="operation">
          <option value="+">Сложение (+)</option>
          <option value="-">Вычитание (-)</option>
          <option value="*">Умножение (×)</option>
          <option value="/">Деление (÷)</option>
          <option value="^">Возведение в степень (^)</option>
        </select>
      </div>
      
      <div class="input-group">
        <label>Второе число:</label>
        <input type="number" v-model.number="num2" @keyup.enter="calculate" />
      </div>
      
      <button @click="calculate" class="calculate-btn">Рассчитать</button>
      
      <div class="result">
        <h3>Результат: {{ result }}</h3>
      </div>
      
      <div class="history" v-if="history.length">
        <h4>История расчетов:</h4>
        <ul>
          <li v-for="(item, idx) in history" :key="idx">
            {{ item }}
          </li>
        </ul>
        <button @click="clearHistory" class="clear-btn">Очистить историю</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const num1 = ref(0)
const num2 = ref(0)
const operation = ref('+')
const result = ref(0)
const history = ref([])

const calculate = () => {
  let res = 0
  switch (operation.value) {
    case '+':
      res = num1.value + num2.value
      break
    case '-':
      res = num1.value - num2.value
      break
    case '*':
      res = num1.value * num2.value
      break
    case '/':
      res = num2.value !== 0 ? num1.value / num2.value : NaN
      break
    case '^':
      res = Math.pow(num1.value, num2.value)
      break
    default:
      res = 0
  }
  
  if (isNaN(res)) {
    result.value = 'Ошибка: деление на ноль'
  } else {
    result.value = res.toFixed(2)
    history.value.unshift(`${num1.value} ${operation.value} ${num2.value} = ${result.value}`)
    if (history.value.length > 10) history.value.pop()
  }
}

const clearHistory = () => {
  history.value = []
}
</script>

<style scoped>
.task-card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.input-group {
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
}

.input-group input,
.input-group select {
  width: 100%;
  padding: 10px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.input-group input:focus,
.input-group select:focus {
  outline: none;
  border-color: #667eea;
}

.calculate-btn {
  width: 100%;
  padding: 12px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  transition: background 0.3s;
  margin-bottom: 20px;
}

.calculate-btn:hover {
  background: #5a67d8;
}

.result {
  padding: 20px;
  background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
  border-radius: 8px;
  text-align: center;
  margin: 20px 0;
}

.result h3 {
  color: #667eea;
  font-size: 1.5rem;
}

.history {
  background: #f8f9fa;
  padding: 15px;
  border-radius: 8px;
  margin-top: 20px;
}

.history h4 {
  margin-bottom: 10px;
  color: #333;
}

.history ul {
  list-style: none;
  max-height: 200px;
  overflow-y: auto;
}

.history li {
  padding: 8px;
  font-family: monospace;
  border-bottom: 1px solid #e0e0e0;
}

.clear-btn {
  margin-top: 10px;
  padding: 6px 12px;
  background: #e53e3e;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.clear-btn:hover {
  background: #c53030;
}
</style>