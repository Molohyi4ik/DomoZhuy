<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

const editing = ref(false)
const form = ref({
  name: '',
  address: '',
})

if (auth.currentUser !== null) {
  form.value.name = auth.currentUser.name
  form.value.address = auth.currentUser.address
}

function toggleEdit() {
  if (editing.value === true) {
    auth.updateProfile(form.value.name, form.value.address)
    editing.value = false
  } else {
    editing.value = true
  }
}

const orders = ref([
  { id: 1042, date: '12.12.2026', total: 890 },
  { id: 1039, date: '08.12.2026', total: 1200 },
  { id: 1031, date: '01.12.2026', total: 650 },
])
</script>

<template>
  <section class="profile">
    <h1 class="profile_title">Личный кабинет</h1>

    <div v-if="!auth.isAuthenticated" class="profile_guest">
      <p>Вы не вошли в аккаунт.</p>
      <RouterLink to="/login" class="profile_btn">Войти</RouterLink>
    </div>

    <template v-else>
      <div class="profile_card">
        <div class="profile-field">
          <span>Номер:</span>
          <input :value="auth.currentUser.phone" type="tel" disabled />
        </div>

        <div class="profile-field">
          <span>Имя:</span>
          <input v-model="form.name" type="text" :disabled="!editing" placeholder="Введите имя" />
        </div>

        <div class="profile-field">
          <span>Адрес:</span>
          <input v-model="form.address" type="text" :disabled="!editing" placeholder="Укажите адрес доставки" />
        </div>

        <div class="profile_actions">
          <button class="profile_btn" type="button" @click="toggleEdit">
            {{ editing ? 'Сохранить' : 'Изменить' }}
          </button>
          <button class="profile_btn profile_btn--outline" type="button" @click="auth.logout()">
            Выйти
          </button>
        </div>
      </div>

      <h2 class="profile_history-title">История:</h2>

      <div class="orders">
        <div v-for="o in orders" :key="o.id" class="order">
          <p>Дата: {{ o.date }}</p>
          <p>Цена: {{ o.total }} ₽</p>
        </div>
      </div>
    </template>
  </section>
</template>