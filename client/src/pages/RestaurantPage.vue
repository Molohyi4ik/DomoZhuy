<script setup>
import { useRoute } from 'vue-router'
import { useCartStore } from '@/stores/cart'

const route = useRoute()
const cart = useCartStore()

const restaurantId = Number(route.params.id)

const restaurants = {
  1: 'Вкусно - и точка',
  2: 'Бургер Кинг',
  3: "Ростик'с",
}

const restaurantName = restaurants[restaurantId] || 'Ресторан'

const menu = [
  {
    id: 1,
    title: 'ТУ КОМБО',
    description: 'два ростмастера',
    price: 450,
    image: 'https://s82079.cdn.ngenix.net/a2mwwda55kwzo9s4y1ybittkyp2p.png',
  },
  {
    id: 2,
    title: 'острые крылышки',
    description: 'курочка в квадратной коробочке',
    price: 500,
    image: 'https://truesharing.ru/wp-content/uploads/2024/09/Ростикс-Курица-в-Квадрате-фото.jpg',
  },
  {
    id: 3,
    title: 'булочка',
    description: 'сыр, соус, огурчик пикуля',
    price: 80,
    image: 'https://s82079.cdn.ngenix.net/xv7zju4iyozjs59p6ba0dzuk3mlg.png',
  },
]

function add(item) {
  cart.addItem(item)
}

function remove(item) {
  cart.removeItem(item.id)
}
</script>

<template>
  <section>
    <div class="rest-banner">
      <h1>{{ restaurantName }}</h1>
    </div>

    <div class="rest-card">
      <div v-for="item in menu" :key="item.id" class="menu-item">
        <img :src="item.image" alt="" class="menu-item_img" />
        <div class="menu-item_info">
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
          <p class="menu-item_price">{{ item.price }} ₽</p>
          <div class="menu-item_actions">
            <button class="menu-item_btn" @click="add(item)">+</button>
            <button class="menu-item_btn" @click="remove(item)">−</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>