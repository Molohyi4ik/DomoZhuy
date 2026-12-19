<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const phone = ref('')
const error = ref('')

function submit() {
  error.value = ''

  const res = auth.loginOrRegister(phone.value)
  if (res.ok === false) {
    error.value = res.error
    return
  }

  router.push('/profile')
}
</script>

<template>
  <section class="auth">
    <h1 class="auth_title">Вход</h1>

    <form class="auth_card" @submit.prevent="submit">
      <label class="auth_field">
        <span>Номер телефона</span>
        <input v-model="phone" type="tel" placeholder="+7 999 123-45-67" />
      </label>

      <p v-if="error" class="auth_error">{{ error }}</p>

      <button class="auth_btn" type="submit">Продолжить</button>

      <p class="auth_hint">
        Нет аккаунта?
        <RouterLink to="/register" class="auth_link">Зарегистрироваться</RouterLink>
      </p>
    </form>
  </section>
</template>