<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const name = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const error = ref('')

function submit() {
  error.value = ''

  const res = auth.register(name.value, email.value, phone.value, password.value)
  if (res.ok === false) {
    error.value = res.error
    return
  }

  router.push('/profile')
}
</script>

<template>
  <section class="auth">
    <h1 class="auth_title">Регистрация</h1>

    <form class="auth_card" @submit.prevent="submit">
      <label class="auth_field">
        <span>Имя</span>
        <input v-model="name" type="text" placeholder="Иван Иванов" />
      </label>

      <label class="auth_field">
        <span>E-mail</span>
        <input v-model="email" type="email" placeholder="ivan@example.com" />
      </label>

      <label class="auth_field">
        <span>Номер телефона</span>
        <input v-model="phone" type="tel" placeholder="+7 999 123-45-67" />
      </label>

      <label class="auth_field">
        <span>Пароль</span>
        <input v-model="password" type="password" placeholder="Минимум 6 символов" />
      </label>

      <p v-if="error" class="auth_error">{{ error }}</p>

      <button class="auth_btn" type="submit">Зарегистрироваться</button>

      <p class="auth_hint">
        Уже есть аккаунт?
        <RouterLink to="/login" class="auth_link">Войти</RouterLink>
      </p>
    </form>
  </section>
</template>