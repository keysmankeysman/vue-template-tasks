<!-- components/Layout/Breadcrumbs.vue -->
<template>
  <div class="breadcrumbs" v-if="route.meta.title">
    <span>🏠 Главная</span>
    <span class="separator">/</span>
    <span class="current">{{ route.meta.title }}</span>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<style scoped>
.breadcrumbs {
  margin-bottom: 20px;
  padding: 10px 0;
  color: #666;
  font-size: 14px;
}

.separator {
  margin: 0 8px;
}

.current {
  color: #667eea;
  font-weight: 500;
}
</style>