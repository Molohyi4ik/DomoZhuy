import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref(JSON.parse(localStorage.getItem('cart')) || [])

  watch(
    items,
    (val) => localStorage.setItem('cart', JSON.stringify(val)),
    { deep: true }
  )

  const totalCount = computed(() => {
    let sum = 0
    for (let i = 0; i < items.value.length; i++) {
      sum += items.value[i].quantity
    }
    return sum
  })

  const totalPrice = computed(() => {
    let sum = 0
    for (let i = 0; i < items.value.length; i++) {
      sum += items.value[i].price * items.value[i].quantity
    }
    return sum
  })

  function addItem(dish) {
    let found = null
    for (let i = 0; i < items.value.length; i++) {
      if (items.value[i].id === dish.id) {
        found = items.value[i]
        break
      }
    }

    if (found !== null) {
      found.quantity++
    } else {
      items.value.push({
        id: dish.id,
        title: dish.title,
        price: dish.price,
        quantity: 1,
      })
    }
  }

  function removeItem(id) {
    for (let i = 0; i < items.value.length; i++) {
      if (items.value[i].id === id) {
        if (items.value[i].quantity > 1) {
          items.value[i].quantity--
        } else {
          items.value.splice(i, 1)
        }
        break
      }
    }
  }

  function clear() {
    items.value = []
  }

  return { items, totalCount, totalPrice, addItem, removeItem, clear }
})