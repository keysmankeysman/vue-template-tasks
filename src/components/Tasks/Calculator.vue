<template>
  <div class="task-card">
    <h2>📊 Калькулятор расчетов</h2>
    
    <div class="calculator">
      <div class="input-group">
        <label>Первое число:</label>
        <input type="number" v-model.number="num1" />
      </div>
      
      <div class="input-group">
        <label>Второе число:</label>
        <input type="number" v-model.number="num2" />
      </div>
      
      <div class="operations">
        <button @click="operation = '+'">➕ Сложение</button>
        <button @click="operation = '-'">➖ Вычитание</button>
        <button @click="operation = '*'">✖️ Умножение</button>
        <button @click="operation = '/'">➗ Деление</button>
      </div>
      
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
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const num1 = ref(0)
const num2 = ref(0)
const operation = ref('+')
const history = ref([])

const result = computed(() => {
  let res = 0
  switch (operation.value) {
    case '+': res = num1.value + num2.value; break
    case '-': res = num1.value - num2.value; break
    case '*': res = num1.value * num2.value; break
    case '/': res = num2.value !== 0 ? num1.value / num2.value : 'Ошибка (деление на 0)'; break
  }
  return res
})

// Сохраняем в историю при изменении
watch([num1, num2, operation], () => {
  if (typeof result.value === 'number') {
    history.value.unshift(`${num1.value} ${operation.value} ${num2.value} = ${result.value}`)
    if (history.value.length > 5) history.value.pop()
  }
})
</script>

<style scoped>
.input-group {
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
}

.input-group input {
  width: 100%;
  padding: 10px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
}

.operations {
  display: flex;
  gap: 10px;
  margin: 20px 0;
}

.operations button {
  flex: 1;
  padding: 12px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s;
}

.operations button:hover {
  background: #5a67d8;
}

.result {
  padding: 20px;
  background: #f7fafc;
  border-radius: 8px;
  text-align: center;
  margin: 20px 0;
}

.history {
  background: #f8f9fa;
  padding: 15px;
  border-radius: 8px;
}

.history ul {
  margin-top: 10px;
  list-style: none;
}

.history li {
  padding: 5px 0;
  font-family: monospace;
}
</style>