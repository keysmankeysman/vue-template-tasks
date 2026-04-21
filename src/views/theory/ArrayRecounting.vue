<script setup>
import { ref, computed } from 'vue'

const goods = ref(['Смартфон', 'Чехол для телефона', 'Футболка хлопок', 'Настольная лампа'])
const timer = ref('')
const status = ref('Сейчас будут изменены названия товаров')

const goodsUpdate = computed(() => {
  return goods.value
})

const changeGoods = () => {
  goods.value[0] = 'новое имяяя12'
  goods.value[1] = 'сам ты чехол'
  goods.value[2] = 'хлопóк хлопóк'
  goods.value[3] = 'ахахахах кампа'
  status.value = 'Этап 1: Имена товаров, computed не пересчитался'
}

const removeGoods = () => {
  goods.value.splice(1, 2) 
  status.value = 'Этап 2: Элементы удалены, computed пересчитался'
}

const startCountdown = (callback) => {
  let count = 3
  timer.value = count + '...'
  const interval = setInterval(() => {
    count--
    if (count > 0) {
      timer.value = count + '...'
    } else {
      clearInterval(interval)
      timer.value = ''
      if (callback) callback() 
    }
  }, 1000)
}

startCountdown(() => {
  changeGoods() 
  setTimeout(() => {
    startCountdown(() => {
      removeGoods() 
    })
  }, 3000)
})
</script>

<template>
  <div class="goods-container">
    <h2 class="goods-title">Список товаров - массив</h2>
    <div class="status">{{ status }}</div>
    
    <!-- Контейнер для таймера с фиксированной высотой -->
    <div class="timer-wrapper">
      <div class="timer">{{ timer }}</div>
    </div>

    <div class="goods-grid">
      <div class="good-card" v-for="good in goodsUpdate" :key="good">
        <span class="good-name">{{ good }}</span>
      </div>
    </div>

    <div class="rules">
      <h3>Правила работы computed в Vue:</h3>
      <pre>
        const goods = [
          'Смартфон', 
          'Чехол для телефона', 
          'Футболка хлопок', 
          'Настольная лампа'
        ]
      </pre>
      <ol>
        <li>Компьютед не пересчитывается при изменении названий свойств массива</li>
        <li>Компьютед пересчитывается при добавлении или удалении элементов (изменение длины массива).</li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
.goods-container {
  max-width: 800px;
  margin: 2rem auto;
  padding: 1rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.goods-title {
  text-align: center;
  color: #333;
  font-size: 2rem;
  margin-bottom: 2rem;
  font-weight: 600;
}

.status {
  text-align: center;
  font-size: 1.1rem;
  font-weight: 500;
  color: #666;
  margin-bottom: 1rem;
  padding: 0.5rem;
  background: rgba(255, 255, 200, 0.8);
  border-radius: 8px;
  min-height: 2.5rem; /* Резерв места для текста статуса */
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Фиксация места под таймер */
.timer-wrapper {
  height: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.timer {
  font-size: 2rem;
  font-weight: bold;
  color: #ff6b6b;
}

.goods-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.good-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.good-name {
  font-size: 1.1rem;
  font-weight: 500;
  color: #555;
  line-height: 1.4;
}

.rules {
  margin-top: 2rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 12px;
}

.rules h3 {
  color: #333;
  margin-bottom: 1rem;
}

.rules ol {
  padding-left: 1.5rem;
}

.rules li {
  margin-bottom: 0.5rem;
  color: #555;
}

@media (max-width: 768px) {
  .goods-grid {
    grid-template-columns: 1fr;
  }
}
</style>