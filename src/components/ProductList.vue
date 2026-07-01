<script setup>
import { ref } from 'vue'
import { useCart } from '../stores/cart.js'

const products = ref([
  { id: 1, name: 'Casque audio', price: 49.99, image: '🎧' },
  { id: 2, name: 'Souris sans fil', price: 29.99, image: '🖱️' },
  { id: 3, name: 'Clavier mécanique', price: 89.99, image: '⌨️' },
  { id: 5, name: 'Webcam HD', price: 39.99, image: '📷' }
])

const { addToCart } = useCart()
</script>

<template>
  <div class="product-grid">
    <div v-for="product in products" :key="product.id" class="product-card">
      <div class="product-image">{{ product.image }}</div>
      <h3>{{ product.name }}</h3>
      <p class="price">{{ product.price.toFixed(2) }} €</p>
      <button @click="addToCart(product)">Ajouter au panier</button>
    </div>
  </div>
</template>

<style scoped>
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}
.product-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0,0,0,0.04);
  transition: transform 0.2s;
}
.product-card:hover {
  transform: translateY(-4px);
}
.product-image {
  font-size: 3rem;
  margin-bottom: 12px;
}
h3 {
  font-size: 1rem;
  margin-bottom: 8px;
}
.price {
  font-weight: 600;
  margin-bottom: 12px;
  color: #007aff;
}
button {
  background: #007aff;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 500;
}
button:hover {
  background: #0066d6;
}
</style>