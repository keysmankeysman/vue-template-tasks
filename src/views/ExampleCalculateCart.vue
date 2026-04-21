<script setup>
import { ref, computed } from 'vue'

const cartItems = ref([
  { name: 'Ноутбук', price: 75000, quantity: 1 },
  { name: 'Мышь', price: 2500, quantity: 2 },
  { name: 'Клавиатура', price: 5000, quantity: 1 }
])

const totalPrice = computed(() => {
  return cartItems.value.reduce((sum, item) => 
    sum + (item.price * item.quantity), 0
  )
})

const discount = computed(() => {
  return totalPrice.value > 50000 ? totalPrice.value * 0.1 : 0
})

const finalPrice = computed(() => totalPrice.value - discount.value)

const totalItems = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + item.quantity, 0)
})

setTimeout(() => {
  progress.value = progress.value + 15
}, 2000)

const progress = ref(65)

const progressColor = computed(() => {
  if (progress.value < 30) return 'danger'
  if (progress.value < 70) return 'warning'
  return 'success'
})
</script>

<template>
  <div class="cart-container">
    <h1>Корзина покупок</h1>

    <!-- Список товаров -->
    <div class="cart-list">
      <div v-for="(item, index) in cartItems" :key="index" class="cart-item">
        <div class="item-info">
          <span class="item-name">{{ item.name }}</span>
          <span class="item-price">{{ item.price.toLocaleString() }} ₽</span>
        </div>
        
        <div class="item-controls">
          <button @click="item.quantity > 0 && item.quantity--">-</button>
          <input type="number" v-model.number="item.quantity" min="0">
          <button @click="item.quantity++">+</button>
        </div>
        
        <div class="item-total">
          {{ (item.price * item.quantity).toLocaleString() }} ₽
        </div>
      </div>
    </div>

    <!-- Блок прогресса (например, до бесплатной доставки) -->
    <div class="progress-section">
      <div class="progress-header">
        <span>Статус оформления: {{ progress }}%</span>
      </div>
      <div class="progress-bar-bg">
        <div 
          class="progress-bar-fill" 
          :class="progressColor"
          :style="{ width: progress + '%' }"
        ></div>
      </div>
    </div>

    <!-- Итоговая информация -->
    <div class="cart-summary">
      <div class="summary-row">
        <span>Товаров ({{ totalItems }} шт.):</span>
        <span>{{ totalPrice.toLocaleString() }} ₽</span>
      </div>
      
      <div v-if="discount > 0" class="summary-row discount">
        <span>Скидка 10% (акция):</span>
        <span>- {{ discount.toLocaleString() }} ₽</span>
      </div>

      <hr>

      <div class="summary-row total">
        <span>Итого к оплате:</span>
        <span>{{ finalPrice.toLocaleString() }} ₽</span>
      </div>

      <button class="checkout-btn" :disabled="totalItems === 0">
        Оформить заказ
      </button>
    </div>
  </div>
</template>

<style scoped>
.cart-container {
  max-width: 600px;
  margin: 20px auto;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  padding: 20px;
  border: 1px solid #eee;
  border-radius: 12px;
  background: #fdfdfd;
}

.cart-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
}

.item-info {
  flex: 2;
}

.item-name {
  display: block;
  font-weight: bold;
}

.item-price {
  font-size: 0.9rem;
  color: #666;
}

.item-controls {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
}

.item-controls input {
  width: 40px;
  text-align: center;
  border: 1px solid #ddd;
  border-radius: 4px;
}

/* .item-controls button {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;
} */

.item-controls button {
/* Базовые размеры */
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;

  /* Центрирование символов + и - */
  display: flex;          /* Включаем флексбокс */
  align-items: center;    /* Центрируем по вертикали */
  justify-content: center; /* Центрируем по горизонтали */

  /* Улучшение внешнего вида текста */
  font-size: 18px;        /* Размер символа */
  line-height: 0;         /* Убираем межстрочный интервал, который может смещать текст */
  padding: 0;             /* Убираем внутренние отступы браузера */
}

/* Эффект при наведении, чтобы кнопка выглядела живой */
.item-controls button:hover {
  background-color: #f0f0f0;
  border-color: #bbb;
}

.item-total {
  flex: 1;
  text-align: right;
  font-weight: bold;
}

/* Прогресс-бар */
.progress-section {
  margin: 25px 0;
}

.progress-header {
  font-size: 0.85rem;
  margin-bottom: 8px;
}

.progress-bar-bg {
  height: 10px;
  background: #eee;
  border-radius: 5px;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  transition: width 0.3s ease, background-color 0.3s ease;
}

.danger { background-color: #ff4d4f; }
.warning { background-color: #faad14; }
.success { background-color: #52c41a; }

/* Итоги */
.cart-summary {
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.discount {
  color: #ff4d4f;
  font-weight: 500;
}

.total {
  font-size: 1.25rem;
  font-weight: bold;
  margin-top: 10px;
}

.checkout-btn {
  width: 100%;
  padding: 12px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  margin-top: 15px;
}

.checkout-btn:disabled {
  background-color: #ccc;
}

hr {
  border: 0;
  border-top: 1px solid #eee;
  margin: 15px 0;
}
</style>