<template>
  <div class="app-grid">
    <nav class="sidebar-main">
      <div class="sidebar-header">computed и побочные эффекты</div>

      <router-link class="nav-link" to="/recounting-variables">пересчитывание переменных</router-link>
      <router-link class="nav-link" to="/recounting-array">пересчитывание массива</router-link>


      <div class="sidebar-header">Теория computed</div>

      <router-link class="nav-link" to="/recounting-variables">пересчитывание переменных</router-link>
      <router-link class="nav-link" to="/recounting-array">пересчитывание массива</router-link>
      <router-link class="nav-link" to="/recounting-array-ii">пересчитывание массива ИИ</router-link>
      <router-link class="nav-link" to="/recounting-array-objects">пересчитывание массива объектов</router-link>

      <div class="sidebar-header">Основное</div>

      <div class="nav-group">
        <div class="nav-group-title">Фильтрация</div>
        <div class="nav-group-children">
          <router-link class="nav-link sub-link" to="/filters">Общий пример</router-link>
          <router-link class="nav-link sub-link" to="/filters-simple">Пример 0 - простой фильтр</router-link>
          <router-link class="nav-link sub-link" to="/filters-to-string">Пример 1 - фильтрация</router-link>
        </div>
      </div>

      <router-link class="nav-link" to="/example-2-formatter">Пример 2 - форматирование</router-link>
      <router-link class="nav-link" to="/example-3-check-validate-form">Пример 3 - проверка валидации</router-link>
      <router-link class="nav-link" to="/example-4-calculate-cart">Пример 4 - Расчеты</router-link>

      <div class="nav-group">
        <div class="nav-group-title">Пагинация</div>
        <div class="nav-group-children">
          <router-link class="nav-link sub-link" to="/pagination/">Общий пример</router-link>
          <router-link class="nav-link sub-link" to="/pagination/repeat">Общий пример - повторение</router-link>
          <router-link class="nav-link sub-link" to="/pagination/filter-category-only">Фильтр категорий</router-link>
          <router-link class="nav-link sub-link" to="/pagination/simple-my">Версия My</router-link>
          <router-link class="nav-link sub-link" to="/pagination/simple-my-ii">Версия My ИИ</router-link>
        </div>
      </div>

      <div class="sidebar-header" style="margin-top: 20px;">Состояние и данные</div>
      <router-link class="nav-link" to="/example-6-hard-object-state">Пример 6 - Состояние</router-link>
      <router-link class="nav-link" to="/example-7-cash">Пример 7 - Кэширование</router-link>
      <router-link class="nav-link" to="/test">Тестирование</router-link> 
    </nav>

    <main class="content-area">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.app-grid {
  display: grid;
  grid-template-columns: 250px 1fr;
  min-height: 100vh;
  width: 100%;
}

.sidebar-main {
  background-color: #2c3e50;
  display: flex;
  flex-direction: column;
  padding: 15px;
  border-right: 1px solid #3e4f5f;
}

.sidebar-header {
  color: #3eaf7c;
  font-weight: bold;
  margin-bottom: 10px;
  padding-left: 10px;
  text-transform: uppercase;
  font-size: 0.75rem;
  letter-spacing: 1px;
}

/* Стили для древовидной структуры */
.nav-group {
  margin-top: 10px;
}

.nav-group-title {
  color: #94a3b8;
  font-size: 0.85rem;
  padding: 10px;
}

.nav-group-children {
  display: flex;
  flex-direction: column;
  padding-left: 20px; /* Отступ для эффекта вложенности */
  border-left: 1px solid #3e4f5f;
  margin-left: 10px;
}

.nav-link {
  color: #ecf0f1;
  text-decoration: none;
  padding: 8px 12px;
  margin-bottom: 2px;
  border-radius: 6px;
  transition: 0.2s;
  font-size: 0.9rem;
}

.sub-link {
  font-size: 0.85rem;
  padding: 6px 10px;
}

.nav-link:hover {
  background-color: #34495e;
}

.router-link-active:not(.nav-group-title) {
  background-color: #3eaf7c;
  color: white;
}

/* Исправляем подсветку для вложенных путей */
.active {
  background-color: #3eaf7c !important;
}

.content-area {
  background-color: #ffffff;
  padding: 30px;
  overflow-y: auto;
}
</style>