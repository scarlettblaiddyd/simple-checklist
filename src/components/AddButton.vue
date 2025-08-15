<script setup lang="ts">
import { defineProps } from 'vue';
import { Icon } from '@iconify/vue';

defineProps<{
  minus: boolean;
}>()

</script>

<template>
  <div class="fixed flex justify-center bottom-4 right-4 z-50 items-end">
    <button class="min-w-[6rem] min-h-[6rem] bottom-0 right-0" @click="() => $emit('clicked')">
      <Icon v-if="!minus" inline icon="mdi:plus-circle-outline" class="w-full h-full text-primary active:bg-gray-800 rounded-full"/>
      <Icon v-if="minus" inline icon="mdi:minus-circle-outline" class="w-full h-full text-primary active:bg-gray-800 rounded-full"/>
    </button>
  </div>
</template>
