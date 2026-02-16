<script setup>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <Navbar />
    <RouterView />
    <Footer />
  </div>
</template>
