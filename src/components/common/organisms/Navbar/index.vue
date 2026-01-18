<script setup lang="ts">
import { MENUS } from '@/constants'
import logo from '@/assets/logo.svg'
</script>

<template>
  <div class="w-full flex flex-col items-center justify-center">
    <nav class="h-20 flex flex-row items-center justify-between z-20 max-w-7xl w-full mx-auto">
      <img :src="logo" alt="nfthub logo" />
      <ul class="flex flex-row items-center justify-center gap-4">
        <li v-for="menu in MENUS" :key="menu.path">
          <a :href="menu.path" class="capitalize font-inter font-bold">
            {{ menu.name }}
          </a>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style scoped lang="scss"></style>
