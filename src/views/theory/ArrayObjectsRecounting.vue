<script setup>
import { ref, computed } from 'vue'

const goods = ref([
  { id: 1, name: 'Смартфон', category: 'Электроника' },
  { id: 2, name: 'Чехол для телефона', category: 'Аксессуары' },
  { id: 3, name: 'Футболка хлопок', category: 'Одежда' },
  { id: 4, name: 'Коврик для йоги', category: 'Спорт' },
])
const timer = ref('')
const status = ref('Сейчас будут изменены названия товаров')

const goodsUpdate = computed(() => {
  return goods.value
})

const changeGoods = () => {
  goods.value[0].id = '100'
  goods.value[1].id = '200'
  goods.value[2].id = '300'
  goods.value[3].id = '400'
  
  goods.value[0].name = 'новое имяяя'
  goods.value[1].name = 'сам ты чехол'
  goods.value[2].name = 'хлопóк хлопóк'
  goods.value[3].name = 'ахахахах кампа'

  goods.value[0].category = '_'
  goods.value[1].category = '_ _'
  goods.value[2].category = '***'
  goods.value[3].category = '...'

  status.value = 'Этап 1: Элементы массива изменены, но computed не пересчитался'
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
    <h2 class="goods-title">Список товаров - массив объектов</h2>
    <div class="status">{{ status }}</div>
    
    <!-- Контейнер для таймера с фиксированной высотой -->
    <div class="timer-wrapper">
      <div class="timer">{{ timer }}</div>
    </div>

    <div class="goods-grid">
      <div class="good-card" v-for="good in goodsUpdate" :key="good.id">
        <span class="item-id">{{ good.id }}</span>
        <span class="item-name">{{ good.name }}</span>
        <span class="item-category">{{ good.category }}</span>
      </div>
    </div>

    <div class="rules">
      <h3>Правила работы computed в Vue:</h3>
      <pre>
        const goods = [
          { id: 1, name: 'Смартфон', category: 'Электроника' },
          { id: 2, name: 'Чехол для телефона', category: 'Аксессуары' },
          { id: 3, name: 'Футболка хлопок', category: 'Одежда' },
          { id: 4, name: 'Коврик для йоги', category: 'Спорт' },
          { id: 5, name: 'Настольная лампа', category: 'Дом' }
        ]
      </pre>
      <ol>
        <li>Компьютед не пересчитывается при изменении названий свойств массива объектов</li>
        <li>Компьютед пересчитывается при добавлении или удалении элементов (изменение длины массива)</li>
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