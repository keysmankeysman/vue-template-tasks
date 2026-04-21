<template>
  <div class="registration-form">
    <h2>Регистрация</h2>
    
    <form @submit.prevent="submitForm">
      <!-- Поле Email -->
      <div class="form-group">
        <label for="email">Email</label>
        <input 
          id="email"
          v-model="form.email"
          type="email"
          placeholder="example@mail.com"
          :class="{ 'invalid': form.email && !emailValid }"
        />
        <small v-if="form.email && !emailValid" class="error-text">
          Введите корректный email
        </small>
      </div>

      <!-- Поле Пароль -->
      <div class="form-group">
        <label for="password">Пароль</label>
        <input 
          id="password"
          v-model="form.password"
          type="password"
          placeholder="Минимум 8 символов"
          :class="{ 'invalid': form.password && !passwordLengthValid }"
        />
      </div>

      <!-- Повтор пароля -->
      <div class="form-group">
        <label for="confirm">Подтверждение пароля</label>
        <input 
          id="confirm"
          v-model="form.confirmPassword"
          type="password"
          placeholder="Повторите пароль"
          :class="{ 'invalid': form.confirmPassword && !passwordsMatch }"
        />
        
        <!-- Динамическая подсказка -->
        <p class="hint" :class="{ 
          'success': passwordLengthValid && passwordsMatch, 
          'error': form.password && (!passwordLengthValid || !passwordsMatch) 
        }">
          {{ passwordHint }}
        </p>
      </div>

      <button type="submit" :disabled="!formValid">
        Зарегистрироваться
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const form = ref({
  email: '',
  password: '',
  confirmPassword: ''
})

// Валидация email
const emailValid = computed(() => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(form.value.email)
})

// Проверка совпадения паролей
const passwordsMatch = computed(() => {
  return form.value.password === form.value.confirmPassword
})

// Длина пароля
const passwordLengthValid = computed(() => {
  return form.value.password.length >= 8
})

// Общая валидность формы
const formValid = computed(() => {
  return emailValid.value && 
         passwordsMatch.value && 
         passwordLengthValid.value &&
         form.value.password.length > 0
})

// Подсказки для пользователя
const passwordHint = computed(() => {
  if (form.value.password.length === 0) return 'Введите пароль'
  if (!passwordLengthValid.value) return 'Пароль должен быть не менее 8 символов'
  if (!passwordsMatch.value) return 'Пароли не совпадают'
  return '✓ Пароль подходит'
})
</script>

<style scoped>
.registration-form {
  max-width: 400px;
  margin: 2rem auto;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  font-family: sans-serif;
}

.form-group {
  margin-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
}

label {
  margin-bottom: 0.5rem;
  font-weight: bold;
  font-size: 0.9rem;
}

input {
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  outline: none;
  transition: border-color 0.2s;
}

input:focus {
  border-color: #42b883;
}

input.invalid {
  border-color: #ff4d4f;
}

.hint {
  margin-top: 0.5rem;
  font-size: 0.85rem;
  color: #666;
}

.error-text {
  color: #ff4d4f;
  font-size: 0.8rem;
  margin-top: 0.25rem;
}

.success { color: #42b883; }
.error { color: #ff4d4f; }

button {
  width: 100%;
  padding: 0.75rem;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}

button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>