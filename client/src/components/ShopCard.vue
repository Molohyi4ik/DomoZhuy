<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  item: {
    type: Object,
    required: true,
  },
  showLink: {
    type: Boolean,
    default: false,
  },
  linkTo: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <article class="card">
    <img :src="item.image" alt="" class="card_img" />
    <h3>{{ item.title }}</h3>

    <RouterLink v-if="showLink" :to="linkTo" class="card_btn">
      Перейти
    </RouterLink>
    <span v-else class="card_btn card_btn_disabled">Скоро</span>
  </article>
</template>