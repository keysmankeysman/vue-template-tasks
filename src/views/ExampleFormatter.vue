<script setup>
import { ref, computed } from 'vue'

const price = ref(1499.99)
const date = ref('2024-01-15T10:30:00')

const formattedPrice = computed(() => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB'
  }).format(price.value)
}) 

const formattedDate = computed(() => {
  return new Date(date.value).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    weekday: 'long'
  })
})

const longText = ref('Очень длинный текст, который нужно обрезать и здесь еще какой-то текст, чтобы он был действительно длинным')
const shortText = computed(() => {
  return longText.value.length > 50 
    ? longText.value.substring(0, 47) + '...'
    : longText.value
})
</script>

<template>
  
<div style="color: white;">

Формат цены: {{ formattedPrice }} <br>
Формат даты: {{ formattedDate }} <br>
длинный текст: {{ longText }} <br>
короткий текст: {{ shortText }} <br>

</div>

</template>