import { reactive, computed } from 'vue'

const state = reactive({
  items: []
})

export function useCart() {
  function addToCart(product) {
    const existing = state.items.find(item => item.id === product.id)
    if (existing) {
      existing.quantity++
    } else {
      state.items.push({ ...product, quantity: 1 })
    }
  }

  function removeFromCart(productId) {
    state.items = state.items.filter(item => item.id !== productId)
  }

  function updateQuantity(productId, quantity) {
    const item = state.items.find(item => item.id === productId)
    if (item) {
      item.quantity = Math.max(1, quantity)
    }
  }

  function clearCart() {
    state.items = []
  }

  const itemCount = computed(() =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  )

  const totalPrice = computed(() =>
    state.items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
  )

  return {
    items: state.items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    itemCount,
    totalPrice
  }
}