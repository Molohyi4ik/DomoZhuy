<script setup>
import { RouterLink, RouterView } from 'vue-router'
import logo from '@/assets/logo.png'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'

const auth = useAuthStore()
const cart = useCartStore()
</script>

<template>
  <div class="layout">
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

    <div class="page">
      <aside class="sidebar">
        <h2 class="sidebar_title">Каталог</h2>
        <nav class="sidebar_nav">
          <RouterLink to="/" class="sidebar_link">Рестораны</RouterLink>
          <RouterLink to="/" class="sidebar_link">Магазины</RouterLink>
          <RouterLink to="/" class="sidebar_link">Готовая еда</RouterLink>
          <RouterLink to="/" class="sidebar_link">Овощи и фрукты</RouterLink>
          <RouterLink to="/" class="sidebar_link">Напитки</RouterLink>
          <RouterLink to="/" class="sidebar_link">Сладости</RouterLink>
        </nav>
      </aside>

      <main class="content">
        <RouterView />
      </main>

      <aside class="cart">
        <h2 class="cart_title">Корзина</h2>

        <p v-if="cart.items.length === 0" class="cart_empty">
          Пустая корзина
        </p>

        <div v-else>
          <div v-for="item in cart.items" :key="item.id" class="cart-item">
            <p class="cart-item_title">{{ item.title }}</p>
            <p class="cart-item_price">{{ item.price }} ₽ × {{ item.quantity }}</p>
          </div>

          <div class="cart-total">
            Итого: <strong>{{ cart.totalPrice }} ₽</strong>
          </div>
        </div>
      </aside>
    </div>

    <footer class="footer">
      <span>2026 ДомоЖуй</span>
    </footer>
  </div>
</template>