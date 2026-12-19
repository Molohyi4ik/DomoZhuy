import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const users = ref(JSON.parse(localStorage.getItem('users')) || [])
  const currentUser = ref(JSON.parse(localStorage.getItem('currentUser')) || null)

  const isAuthenticated = computed(() => {
    return currentUser.value !== null
  })

  function save() {
    localStorage.setItem('users', JSON.stringify(users.value))
    localStorage.setItem('currentUser', JSON.stringify(currentUser.value))
  }

  function loginOrRegister(phone) {
    const cleanPhone = phone.trim()
    if (cleanPhone === '') return { ok: false, error: 'Введите номер телефона' }

    let user = null
    for (let i = 0; i < users.value.length; i++) {
      if (users.value[i].phone === cleanPhone) {
        user = users.value[i]
        break
      }
    }

    if (user === null) {
      user = { phone: cleanPhone, name: '', email: '', address: '', password: '' }
      users.value.push(user)
    }

    currentUser.value = user
    save()
    return { ok: true }
  }

  function register(name, email, phone, password) {
    if (name.trim() === '') return { ok: false, error: 'Введите имя' }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(email.trim())) return { ok: false, error: 'Некорректный e-mail' }

    if (phone.trim() === '') return { ok: false, error: 'Введите номер телефона' }

    if (password.length < 6) return { ok: false, error: 'Пароль минимум 6 символов' }

    for (let i = 0; i < users.value.length; i++) {
      if (users.value[i].phone === phone.trim()) {
        return { ok: false, error: 'Такой номер уже есть' }
      }
    }

    const user = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: '',
      password: password,
    }

    users.value.push(user)
    currentUser.value = user
    save()
    return { ok: true }
  }

  function updateProfile(name, address) {
    if (currentUser.value === null) return

    currentUser.value.name = name
    currentUser.value.address = address
    save()
  }

  function logout() {
    currentUser.value = null
    localStorage.removeItem('currentUser')
  }

  return { currentUser, isAuthenticated, loginOrRegister, register, updateProfile, logout }
})