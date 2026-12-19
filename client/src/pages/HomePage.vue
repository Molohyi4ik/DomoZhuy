<script setup>
import skidki from '@/assets/skidki.png'
import is_domozhyi from '@/assets/is_domozhyi.png'
import novinki from '@/assets/novinki.png'

const banners = [
  { id: 1, image: skidki },
  { id: 2, image: is_domozhyi },
  { id: 3, image: novinki },
]

const restaurants = [
  {
    id: 1,
    title: 'Вкусно - и точка',
    image: 'https://tc-edelweiss.ru/uploads/stores/2025-10-29/654851a668b99a7ff97009cb837a8556.png',
  },
  {
    id: 2,
    title: 'Бургер Кинг',
    image: 'https://eda.yandex/images/1368744/a1a02e4956997fff707d4f5967eb7c6f-1600x1200.jpg',
  },
  {
    id: 3,
    title: "Ростик'с",
    image: 'https://avatars.mds.yandex.net/i?id=e914461ad261a4b9af057f2cb31602f4_l-3924636-images-thumbs&n=13',
  },
]

const shops = [
  {
    id: 4,
    title: 'Пятёрочка',
    image: 'https://avatars.mds.yandex.net/i?id=8d82f19ba2610a7344f6a44a01b3ffda_l-4662214-images-thumbs&n=13',
  },
  {
    id: 5,
    title: 'Магнит',
    image: 'https://i.pinimg.com/originals/4e/f4/7b/4ef47b3459e9cc8a79a22340ff7c8ebb.png',
  },
  {
    id: 6,
    title: 'Лента',
    image: 'https://media.rbcdn.ru/media/upload_tmp/2021/logo-01.png',
  },
]
</script>

<template>
  <section>
    <div class="banner-grid">
      <div class="banner banner--big">
        <img :src="banners[0].image" alt="" class="banner_img" />
      </div>
      <div class="banner">
        <img :src="banners[1].image" alt="" class="banner_img" />
      </div>
      <div class="banner">
        <img :src="banners[2].image" alt="" class="banner_img" />
      </div>
    </div>

    <h2 class="section-title">Рестораны</h2>
    <div class="cards">
      <article v-for="r in restaurants" :key="r.id" class="card">
        <img :src="r.image" alt="" class="card_img" />
        <h3>{{ r.title }}</h3>

        <RouterLink v-if="r.id === 3" :to="`/restaurant/${r.id}`" class="card_btn">
          Перейти
        </RouterLink>
        <span v-else class="card_btn card_btn_disabled">Скоро</span>
      </article>
    </div>

    <h2 class="section-title">Магазины</h2>
    <div class="cards">
      <article v-for="s in shops" :key="s.id" class="card">
        <img :src="s.image" alt="" class="card_img" />
        <h3>{{ s.title }}</h3>
        <span class="card_btn card_btn_disabled">Скоро</span>
      </article>
    </div>
  </section>
</template>