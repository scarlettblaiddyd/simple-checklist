<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useListStore } from '../stores/listStore'
import { Icon } from '@iconify/vue'
import type ListItem from '../types/listItem'
import NewListPopup from '@/components/NewListPopup.vue'
import AddButton from '@/components/AddButton.vue'

defineProps<{
  list: ListItem[]
}>()


const listStore = useListStore()
const showNewList = ref<boolean>(false)

onMounted(() => {
  console.log(listStore.listMap)
})
</script>

<template>
  <div class="relative w-full h-full">
    <div class="flex flex-col w-full h-full">
      <div class="flex flex-col gap-[1rem] overflow-y-auto">
        <div v-for="([title, list], index) of listStore.listMap" :key="title" class="w-full flex flex-row rounded-2xl p-1" :class="index % 2 ? 'bg-primary-bg' : 'bg-neutral'">
          <router-link :to="`/list/${title}`" class=" active:bg-gray-900 w-full">
            <span class="font-bold">{{ title }}</span> - {{ list.length }} items
          </router-link>
          <button @click="listStore.listMap.delete(title)" class="text-primary hover:bg-neutral active:bg-gray-800 rounded-full">
            <Icon inline icon="mdi:trash-can-outline" class="h-full w-full min-w-[1rem] min-h-[1rem]"/>
          </button>

        </div>
      </div>
    </div>
    <NewListPopup class="fixed left-3/4 top-3/4 -translate-y-1/2 -translate-x-3/4" v-if="showNewList"></NewListPopup>
    <AddButton @clicked="showNewList = !showNewList" :minus="showNewList"></AddButton>
  </div>
</template>
