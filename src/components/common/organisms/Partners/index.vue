<script setup lang="ts">
import { PARTNERS } from '@/constants'
</script>

<template>
  <div class="grid grid-cols-4 gap-4">
    <div v-for="partner in PARTNERS" :key="partner.name" class="flex items-center justify-center">
      <img :src="partner.icon" />
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
