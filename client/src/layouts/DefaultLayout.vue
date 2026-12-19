<script setup>
import { RouterLink, RouterView } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()
</script>

<template>
  <div class="layout">
    <AppHeader />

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

          <button class="cart_clear" @click="cart.clear()">Очистить</button>
        </div>
      </aside>
    </div>

    <footer class="footer">
      <span>2026 ДомоЖуй</span>
    </footer>
  </div>
</template>