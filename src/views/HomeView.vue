<script setup lang="ts">
import MainLayout from '@/components/layout/MainLayout.vue'
import FloatingBox from '@/assets/floating-box.png'
import Button from '@/components/common/atoms/Button/index.vue'
import GetStartedArrow from '@/assets/diagonal-arrow.svg'
import PartnersSection from '@/components/common/organisms/Partners/index.vue'
import Divider from '@/assets/divider.svg'
import { AVATARS } from '@/constants'
</script>

<template>
  <MainLayout>
    <div class="flex flex-col items-center justify-center">
      <div class="max-w-screen absolute top-0 w-full max-h-200!">
        <img src="/gradient.png" alt="Photo" class="w-full h-full object-cover max-h-200!" />
      </div>
      <div class="max-w-7xl mx-auto w-full z-20 flex flex-row items-center justify-start pt-20">
        <div class="flex flex-col gap-5">
          <h1 class="font-bold text-7xl">High Quality NFT Collection</h1>
          <p class="text-[#7B7583]">
            A 890 piece custom Nfthub's collection is <br />
            joining the NFT space on Opensea.
          </p>
          <Button label="Get Started" :icon="GetStartedArrow">Get Started</Button>
          <div class="flex flex-row gap-3 items-center justify-start pl-6 mt-10!">
            <div class="flex flex-row">
              <div
                v-for="(avatar, index) in AVATARS"
                :key="avatar"
                class="flex items-center justify-center"
              >
                <div class="rounded-full w-12 h-12 overflow-hidden border-3 border-white -ml-4!">
                  <img :src="avatar" class="" />
                </div>
              </div>
            </div>
            <div class="pt-3">
              <p class="font-bold text-[32px] leading-6">47k+</p>
              <span>Community Members</span>
            </div>
          </div>
        </div>
        <div class="h-140 w-full max-w-160">
          <img :src="FloatingBox" alt="Photo" class="w-full h-full object-contain" />
        </div>
      </div>
      <div class="z-20 gap-10 py-20 flex flex-col items-center justify-center">
        <PartnersSection />
      </div>
      <img :src="Divider" alt="Photo" class="h-5 w-20" />
    </div>
  </MainLayout>
</template>

<style scoped lang="scss"></style>
