<script setup lang="ts">
import Navbar from '@/components/common/organisms/Navbar/index.vue'
import Footer from '@/components/common/organisms/Footer/index.vue'
</script>

<template>
  <div class="flex flex-col min-h-screen w-full">
    <Navbar />
    <main class="flex-1">
      <slot />
    </main>
    <Footer />
  </div>
</template>

<style scoped lang="scss"></style>
