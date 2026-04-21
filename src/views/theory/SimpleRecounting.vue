<script setup>
import { ref, computed } from 'vue'

const num1 = ref(15)
const num2 = ref(20)

const changeNum = (num) => {
  num === 1 ? num1.value++ : num2.value++
}

const checkComputed = computed(() => {
  return num1.value + num2.value
})
</script>

<template>
  <div class="calculator-card">
    <h3 class="title">Реактивный сумматор нахуй</h3>
    
    <div class="calc-row">
      <div class="num-group">
        <span class="num-display">{{ num1 }}</span>
        <button class="btn" @click="changeNum(1)">+ num1</button>
      </div>

      <span class="operator">+</span>

      <div class="num-group">
        <span class="num-display">{{ num2 }}</span>
        <button class="btn" @click="changeNum(2)">+ num2</button>
      </div>

      <span class="operator">=</span>

      <div class="result-group">
        <span class="num-display total">{{ checkComputed }}</span>
      </div>
    </div>

    <div class="rule-box">
      <p>
        В наличии две переменные <code class="code-tag">num1</code> и <code class="code-tag">num2</code>. 
        При изменении любой из них свойство <code class="code-tag highlight">computed</code> 
        автоматически пересчитывается.
      </p>
    </div>
  </div>
</template>

<style scoped>
.calculator-card {
  max-width: 500px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  font-family: 'Inter', system-ui, sans-serif;
  margin-left: auto;
  margin-right: auto;
}

.title {
  margin-top: 0;
  margin-bottom: 20px;
  color: #1e293b;
  font-size: 1.25rem;
}

.calc-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #f8fafc;
  padding: 15px;
  border-radius: 12px;
  margin-bottom: 24px;
}

.num-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.num-display {
  font-size: 1.5rem;
  font-weight: 700;
  color: #334155;
  min-width: 40px;
  text-align: center;
}

.total {
  color: #3eaf7c;
}

.operator {
  font-size: 1.2rem;
  color: #94a3b8;
  font-weight: bold;
}

.btn {
  background-color: #3eaf7c;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.8rem;
  transition: transform 0.1s, background 0.2s;
}

.btn:hover {
  background-color: #339468;
}

.btn:active {
  transform: scale(0.95);
}

.rule-box {
  background-color: #fff1f2;
  border-left: 4px solid #fb7185;
  padding: 12px 16px;
  border-radius: 0 8px 8px 0;
}

.rule-box p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
  color: #475569;
}

.code-tag {
  background: #e2e8f0;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: monospace;
  font-weight: bold;
  color: #e11d48;
}

.code-tag.highlight {
  background: #3eaf7c;
  color: white;
}
</style>