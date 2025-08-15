<script setup lang="ts">
import { ref, onMounted, watch, nextTick } from 'vue'
import { useListStore } from '../stores/listStore'
import { useRoute, useRouter } from 'vue-router'
import debounce from 'lodash.debounce'
import type ListItem from '../types/listItem'
import { Icon } from '@iconify/vue'

const route = useRoute()
const router = useRouter()
const listTitle = route.params.title
const listStore = useListStore()
const curList = ref<ListItem[] | null>()
const title = ref<string>("")

onMounted(() => {
  title.value = Array.isArray(listTitle) ? listTitle[0] : listTitle

  curList.value = listStore.listMap.get(title.value)
  if (!curList.value) {
    console.warn("List not found:", title.value)
  }

})

const newItem = ref<string>('')

watch(newItem, debounce(() => {
  console.log('here')
  addNewItem()
}, 500))

function addNewItem() {
  const description = newItem.value.trim()
  if(!description || !curList.value) return

  console.log("new item")
  curList.value?.push({
    complete: false,
    description: description
  })

  const index = curList.value.length - 1
  newItem.value = ''

  nextTick(() => {
    const newInput =  document.getElementById(`desc-${index}`) as HTMLInputElement | null
    newInput?.focus()
  })

}
</script>

<template>
  <button class="fixed top-8 right-8">
    <Icon inline icon="mdi:arrow-left-thin-circle-outline" class="w-full h-full text-primary active:bg-gray-800 rounded-full min-w-[3rem] min-h-[3rem]"
      @click="router.push('/')"/>
  </button>
  <div class="flex flex-col mt-8 w-full">
    <div class="flex flex-row justify-start items-baseline">
      <span class="text-2xl border-b-2 w-fit mb-4">
        {{ title }}
      </span>
      <button class="text-primary active:bg-gray-800 rounded-full">
        <Icon inline icon="mdi:edit-circle-outline" class="h-1/2 w-full min-w-[1rem] min-h-[1rem]"/>
      </button>
    </div>

    <div v-for="(item, index) of curList" :key="index" class="flex flex-row justify-between rounded-2xl p-1" :class="index % 2 ? 'bg-primary-bg' : 'bg-neutral'">
      <div class="flex flex-row gap-1">
        <input type="checkbox" :id="`checkbox-${index}`" :checked="item.complete" v-model="item.complete" @change="listStore.sortList(title)"/>
        <input type="text" v-model="item.description" :id="`desc-${index}`"/>
      </div>
      <button @click="curList?.splice(index, 1)" class="text-primary active:bg-gray-800 rounded-full">
        <Icon inline icon="mdi:trash-can-outline" class="w-full h-full min-w-[1rem] min-h-[1rem]"/>
      </button>
    </div>
    <input type="text" id="newItem" v-model="newItem" placeholder="Add new item...">
  </div>
</template>

<style lang="css" scoped>
.resetButton {
  @apply h-[3rem] p-[.5rem] align-middle;
}
</style>
