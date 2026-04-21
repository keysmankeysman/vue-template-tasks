<script setup>
import { ref, computed } from 'vue'

const user = ref({
  profile: {
    firstName: 'Иван',
    lastName: 'Петров',
    contacts: {
      email: 'ivan@example.com',
      phone: '+7 (999) 123-45-67'
    }
  },
  settings: {
    theme: 'dark',
    notifications: true
  }
})

// Полное имя пользователя
const fullName = computed(() => {
  return `${user.value.profile.firstName} ${user.value.profile.lastName}`
})

// Инициалы
const initials = computed(() => {
  return user.value.profile.firstName[0] + user.value.profile.lastName[0]
})

// Доступные контакты
const availableContacts = computed(() => {
  const contacts = []
  if (user.value.profile.contacts.email) contacts.push('Email')
  if (user.value.profile.contacts.phone) contacts.push('Телефон')
  return contacts.join(', ')
})

// CSS классы для темы
const themeClasses = computed(() => {
  return {
    'theme-dark': user.value.settings.theme === 'dark',
    'theme-light': user.value.settings.theme === 'light',
    'notifications-enabled': user.value.settings.notifications
  }
})
</script>

<template>
  <div class="profile-page" :class="themeClasses">
    <div class="profile-card">
      <!-- Заголовок и переключатель темы -->
      <div class="card-header">
        <div class="avatar">
          {{ initials }}
        </div>
        <div class="theme-toggle">
          <label>
            <input 
              type="checkbox" 
              :checked="user.settings.theme === 'dark'"
              @change="user.settings.theme = $event.target.checked ? 'dark' : 'light'"
            >
            <span>Темная тема</span>
          </label>
        </div>
      </div>

      <!-- Основная информация -->
      <div class="card-body">
        <h1>{{ fullName }}</h1>
        <div class="badge" v-if="user.settings.notifications">
          Уведомления включены
        </div>

        <div class="info-group">
          <label>Доступные способы связи:</label>
          <p>{{ availableContacts }}</p>
        </div>

        <div class="details">
          <div class="detail-item">
            <span class="label">Email:</span>
            <span class="value">{{ user.profile.contacts.email }}</span>
          </div>
          <div class="detail-item">
            <span class="label">Телефон:</span>
            <span class="value">{{ user.profile.contacts.phone }}</span>
          </div>
        </div>
      </div>

      <!-- Настройки -->
      <div class="card-footer">
        <button @click="user.settings.notifications = !user.settings.notifications">
          {{ user.settings.notifications ? 'Выключить уведомления' : 'Включить уведомления' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Базовые стили */
.profile-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  transition: background-color 0.4s ease;
  font-family: 'Inter', sans-serif;
}

.profile-card {
  width: 350px;
  padding: 2rem;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  transition: all 0.4s ease;
}

/* Стили для светлой темы */
.theme-light {
  background-color: #f0f2f5;
}
.theme-light .profile-card {
  background-color: #ffffff;
  color: #1a1a1a;
}

/* Стили для темной темы */
.theme-dark {
  background-color: #121212;
}
.theme-dark .profile-card {
  background-color: #1e1e1e;
  color: #ffffff;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

/* Аватар с инициалами */
.avatar {
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, #6e8efb, #a777e3);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.theme-toggle {
  font-size: 0.8rem;
}

h1 {
  margin: 0 0 0.5rem 0;
  font-size: 1.5rem;
}

.badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  background-color: #e3f9e5;
  color: #1f7a1f;
  margin-bottom: 1.5rem;
}

/* Применяем стиль если уведомления включены через класс из computed */
.notifications-enabled .badge {
  background-color: #42b883;
  color: white;
}

.info-group {
  margin-bottom: 1.5rem;
}

.info-group label {
  font-size: 0.8rem;
  opacity: 0.6;
  display: block;
}

.details {
  border-top: 1px solid rgba(128, 128, 128, 0.2);
  padding-top: 1rem;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
}

.label { opacity: 0.6; }

button {
  width: 100%;
  margin-top: 1.5rem;
  padding: 10px;
  border-radius: 8px;
  border: none;
  background-color: #42b883;
  color: white;
  cursor: pointer;
  font-weight: 600;
  transition: opacity 0.2s;
}

button:hover {
  opacity: 0.9;
}
</style>