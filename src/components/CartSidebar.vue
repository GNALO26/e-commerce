<script setup>
import { useCart } from '../stores/cart.js'

const { items, updateQuantity, removeFromCart, clearCart, totalPrice, itemCount } = useCart()
</script>

<template>
  <div class="cart">
    <h2>🛒 Mon panier</h2>
    <p v-if="items.length === 0" class="empty">Votre panier est vide.</p>
    <div v-else class="cart-content">
      <ul class="cart-items">
        <li v-for="item in items" :key="item.id" class="cart-item">
          <div class="item-image">{{ item.image }}</div>
          <div class="item-details">
            <span class="item-name">{{ item.name }}</span>
            <span class="item-unit-price">{{ item.price.toFixed(2) }} € / unité</span>
          </div>
          <div class="item-quantity">
            <button @click="updateQuantity(item.id, item.quantity - 1)" :disabled="item.quantity <= 1">−</button>
            <input
              type="number"
              :value="item.quantity"
              @input="updateQuantity(item.id, parseInt($event.target.value) || 1)"
              min="1"
              class="qty-input"
            />
            <button @click="updateQuantity(item.id, item.quantity + 1)">+</button>
          </div>
          <span class="item-subtotal">{{ (item.price * item.quantity).toFixed(2) }} €</span>
          <button @click="removeFromCart(item.id)" class="remove-btn" title="Retirer">✕</button>
        </li>
      </ul>
      <div class="cart-footer">
        <div class="summary">
          <div class="summary-line">
            <span>Articles ({{ itemCount }})</span>
            <span>{{ totalPrice }} €</span>
          </div>
          <div class="summary-line">
            <span>Livraison</span>
            <span>Gratuite</span>
          </div>
          <div class="summary-line total-line">
            <span>Total</span>
            <span>{{ totalPrice }} €</span>
          </div>
        </div>
        <button class="checkout-btn" @click="alert('Commande validée (simulation)')">Valider la commande</button>
        <button @click="clearCart" class="clear-btn">Vider le panier</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart {
  height: 100%;
  display: flex;
  flex-direction: column;
}
h2 {
  margin: 0 0 20px;
  font-size: 1.5rem;
  font-weight: 600;
}
.empty {
  color: #8e8e93;
  text-align: center;
  margin-top: 40px;
}
.cart-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.cart-items {
  list-style: none;
  padding: 0;
  margin: 0;
  flex: 1;
  overflow-y: auto;
}
.cart-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f5;
}
.item-image {
  font-size: 2rem;
  width: 40px;
  text-align: center;
}
.item-details {
  flex: 1;
  min-width: 0;
}
.item-name {
  display: block;
  font-size: 0.95rem;
  font-weight: 500;
}
.item-unit-price {
  font-size: 0.8rem;
  color: #8e8e93;
}
.item-quantity {
  display: flex;
  align-items: center;
  gap: 4px;
}
.item-quantity button {
  background: #f0f0f5;
  border: none;
  border-radius: 6px;
  width: 28px;
  height: 28px;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}
.item-quantity button:hover:not(:disabled) {
  background: #d1d1d6;
}
.item-quantity button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.qty-input {
  width: 40px;
  text-align: center;
  border: 1px solid #d1d1d6;
  border-radius: 6px;
  padding: 4px;
  font-size: 0.9rem;
}
.item-subtotal {
  font-weight: 600;
  min-width: 70px;
  text-align: right;
}
.remove-btn {
  background: none;
  border: none;
  color: #ff3b30;
  font-size: 1.1rem;
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  transition: background 0.2s;
}
.remove-btn:hover {
  background: #ffeeed;
}
.cart-footer {
  border-top: 2px solid #e5e5ea;
  padding-top: 16px;
  margin-top: 16px;
}
.summary {
  margin-bottom: 16px;
}
.summary-line {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 0.95rem;
}
.total-line {
  font-weight: 700;
  font-size: 1.1rem;
  margin-top: 8px;
  border-top: 1px dashed #d1d1d6;
  padding-top: 8px;
}
.checkout-btn {
  width: 100%;
  padding: 14px;
  background: #34c759;
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  margin-bottom: 8px;
  transition: background 0.2s;
}
.checkout-btn:hover {
  background: #28a745;
}
.clear-btn {
  width: 100%;
  padding: 10px;
  background: #ff3b30;
  color: white;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.2s;
}
.clear-btn:hover {
  background: #d63029;
}
</style>