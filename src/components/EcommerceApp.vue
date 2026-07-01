<script setup>
import ProductList from './ProductList.vue'
import CartSidebar from './CartSidebar.vue'
</script>

<template>
  <div class="ecommerce">
    <main class="main">
      <h1>Ma boutique</h1>
      <ProductList />
    </main>
    <aside class="cart-sidebar">
      <CartSidebar />
    </aside>
  </div>
</template>

<style scoped>
.ecommerce {
  display: flex;
  min-height: 100vh;
  font-family: 'Inter', sans-serif;
  background: #f5f5f7;
  color: #1c1c1e;
}
.main {
  flex: 1;
  padding: 32px;
  overflow-y: auto;
}
.cart-sidebar {
  width: 320px;
  background: #fff;
  border-left: 1px solid #e5e5ea;
  padding: 24px;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
}
h1 {
  margin-bottom: 24px;
}
</style>