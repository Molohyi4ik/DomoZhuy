import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const users = ref(JSON.parse(localStorage.getItem('users')) || [])
  const currentUser = ref(JSON.parse(localStorage.getItem('currentUser')) || null)

  const isAuthenticated = computed(() => {
    return currentUser.value !== null
  })

  function saveUsers() {
    localStorage.setItem('users', JSON.stringify(users.value))
  }

  function saveCurrentUser() {
    localStorage.setItem('currentUser', JSON.stringify(currentUser.value))
  }

  function findUserByPhone(phone) {
    for (let i = 0; i < users.value.length; i++) {
      if (users.value[i].phone === phone) {
        return users.value[i]
      }
    }
    return null
  }

  function findUserByEmail(email) {
    for (let i = 0; i < users.value.length; i++) {
      if (users.value[i].email === email) {
        return users.value[i]
      }
    }
    return null
  }

  function loginOrRegister(phone) {
    const cleanPhone = phone.trim()

    if (cleanPhone === '') {
      return { ok: false, error: 'Введите номер телефона' }
    }

    let user = findUserByPhone(cleanPhone)

    if (user === null) {
      user = {
        phone: cleanPhone,
        name: '',
        email: '',
        address: '',
        password: '',
      }
      users.value.push(user)
      saveUsers()
    }

    currentUser.value = user
    saveCurrentUser()
    return { ok: true }
  }

  function register(name, email, phone, password) {
    const cleanName = name.trim()
    const cleanEmail = email.trim()
    const cleanPhone = phone.trim()

    if (cleanName === '') {
      return { ok: false, error: 'Введите имя' }
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(cleanEmail)) {
      return { ok: false, error: 'Некорректный e-mail' }
    }

    if (cleanPhone === '') {
      return { ok: false, error: 'Введите номер телефона' }
    }

    if (password.length < 6) {
      return { ok: false, error: 'Пароль должен содержать минимум 6 символов' }
    }

    if (findUserByPhone(cleanPhone) !== null) {
      return { ok: false, error: 'Пользователь с таким номером уже есть' }
    }

    if (findUserByEmail(cleanEmail) !== null) {
      return { ok: false, error: 'Пользователь с таким e-mail уже есть' }
    }

    const user = {
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      address: '',
      password: password,
    }

    users.value.push(user)
    saveUsers()

    currentUser.value = user
    saveCurrentUser()

    return { ok: true }
  }

  function updateProfile(name, address) {
    if (currentUser.value === null) {
      return
    }

    currentUser.value.name = name
    currentUser.value.address = address

    saveCurrentUser()

    for (let i = 0; i < users.value.length; i++) {
      if (users.value[i].phone === currentUser.value.phone) {
        users.value[i].name = name
        users.value[i].address = address
        break
      }
    }

    saveUsers()
  }

  function logout() {
    currentUser.value = null
    localStorage.removeItem('currentUser')
  }

  return {
    currentUser,
    isAuthenticated,
    loginOrRegister,
    register,
    updateProfile,
    logout,
  }
})