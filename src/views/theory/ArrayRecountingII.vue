<script setup>
import { ref, computed, watch } from 'vue'

const goods = ref(['Смартфон', 'Чехол для телефона', 'Футболка хлопок', 'Настольная лампа'])
const timer = ref('')
const status = ref('Сейчас будут изменены названия товаров')
const flashTrigger = ref(0) // Триггер для анимации круга

// Чистый computed без побочных эффектов
const goodsUpdate = computed(() => {
  return goods.value
})

// Следим за изменениями в goodsUpdate
// deep: true позволяет увидеть изменения ВНУТРИ массива
watch(goodsUpdate, () => {
  flashTrigger.value++ 
}, { deep: true })

const changeGoods = () => {
  // В Vue 3 Proxy отследит это, но мы имитируем "тихое" изменение
  goods.value[0] = 'новое имяяя'
  goods.value[1] = 'сам ты чехол'
  goods.value[2] = 'хлопóк хлопóк'
  goods.value[3] = 'ахахахах кампа'
  status.value = 'Этап 1: Имена изменены (в Vue 3 индикатор сработает из-за Proxy)'
}

const removeGoods = () => {
  goods.value.splice(1, 2) 
  status.value = 'Этап 2: Элементы удалены, массив изменился'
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
    <h2 class="goods-title">Список товаров</h2>
    
    <div class="computed-monitor">
      <!-- Круг перерисовывается только при изменении flashTrigger -->
      <div class="indicator-circle" :key="flashTrigger"></div>
      <span>Индикатор реактивности (сработал: {{ flashTrigger }})</span>
    </div>

    <div class="status">{{ status }}</div>
    
    <div class="timer-wrapper">
      <div class="timer">{{ timer }}</div>
    </div>

    <div class="goods-grid">
      <div class="good-card" v-for="good in goodsUpdate" :key="good">
        <span class="good-name">{{ good }}</span>
      </div>
    </div>

    <div class="rules">
      <h3>Особенности Vue 3:</h3>
      <ol>
        <li>Благодаря <b>Proxy</b>, изменения по индексу <code>arr[i] = 'val'</code> теперь реактивны.</li>
        <li>Чтобы избежать циклов, не меняйте другие <b>ref</b> внутри <code>computed</code>.</li>
        <li>Для визуальных эффектов при изменении данных используйте <b>watch</b>.</li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
.goods-container {
  max-width: 800px;
  margin: 2rem auto;
  padding: 1.5rem;
  font-family: 'Segoe UI', sans-serif;
  background: #f8f9fa;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
}

.computed-monitor {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 10px;
  background: white;
  border-radius: 10px;
  margin-bottom: 1rem;
  border: 1px solid #eee;
}

.indicator-circle {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #42b883;
  animation: pulse 0.6s ease-out;
}

@keyframes pulse {
  0% { transform: scale(1); background: #ffeb3b; box-shadow: 0 0 0 0 rgba(255, 235, 59, 0.7); }
  70% { transform: scale(1.5); box-shadow: 0 0 0 10px rgba(255, 235, 59, 0); }
  100% { transform: scale(1); background: #42b883; }
}

.status {
  text-align: center;
  padding: 10px;
  background: #fff3cd;
  border-radius: 8px;
  margin-bottom: 1rem;
  min-height: 40px;
}

.timer-wrapper {
  height: 40px;
  text-align: center;
  margin-bottom: 1rem;
}

.timer {
  font-size: 1.5rem;
  font-weight: bold;
  color: #e74c3c;
}

.goods-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}

.good-card {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid #eee;
  text-align: center;
}

.rules {
  margin-top: 2rem;
  background: #e9ecef;
  padding: 1rem;
  border-radius: 12px;
}

.rules li {
  margin-bottom: 8px;
}
</style>