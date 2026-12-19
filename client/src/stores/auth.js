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

  function loginOrRegister(phone) {
    const cleanPhone = phone.trim()

    if (cleanPhone === '') {
      return { ok: false, error: 'Введите номер телефона' }
    }

    let user = null
    for (let i = 0; i < users.value.length; i++) {
      if (users.value[i].phone === cleanPhone) {
        user = users.value[i]
        break
      }
    }

    if (user === null) {
      user = {
        phone: cleanPhone,
        name: '',
        address: '',
      }
      users.value.push(user)
      saveUsers()
    }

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
    updateProfile,
    logout,
  }
})