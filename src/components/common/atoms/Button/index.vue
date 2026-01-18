<script setup lang="ts">
defineProps<{
  label: string
  icon?: string
}>()
</script>

<template>
  <button
    class="rounded-full px-10 py-5 border-none text-white text-lg font-bold bg-[linear-gradient(58.08deg,#2600FC_0%,#FF00EA_100%)] flex flex-row items-center justify-center gap-2 w-fit cursor-pointer transition-all duration-300 ease-out hover:scale-105 hover:shadow-[0_0_20px_rgba(255,0,234,0.5)] hover:brightness-110"
    v-bind="$attrs"
  >
    {{ label }}
    <img v-if="icon" :src="icon" />
  </button>
</template>
