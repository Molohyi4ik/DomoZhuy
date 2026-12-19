<script setup>
import { RouterLink } from 'vue-router'
import logo from '@/assets/logo.png'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
</script>

<template>
  <header class="header">
    <div class="header_inner">
      <RouterLink to="/" class="header_logo">
        <img :src="logo" alt="ДомоЖуй" class="header_logo-img" />
      </RouterLink>

      <div class="search">
        <input type="text" class="search_input" placeholder="Найти в ДомоЖуй" />
      </div>

      <nav class="header_nav">
        <RouterLink to="/" class="header_link">Главная</RouterLink>
        <RouterLink to="/profile" class="header_link">Личный кабинет</RouterLink>
      </nav>

      <RouterLink v-if="!auth.isAuthenticated" to="/login" class="header_login">
        Войти
      </RouterLink>

      <div v-else class="header_avatar">
        <template v-if="auth.currentUser.name">
          {{ auth.currentUser.name[0].toUpperCase() }}
        </template>
        <template v-else>А</template>
      </div>
    </div>
  </header>
</template>