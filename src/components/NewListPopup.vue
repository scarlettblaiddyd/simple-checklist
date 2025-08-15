<script setup lang="ts">
import { ref } from 'vue';
import { useListStore } from '../stores/listStore';

const listStore = useListStore()
const title = ref<string>("")

function createList() {
  listStore.createList(title.value)
}

</script>

<template>
  <div class="flex flex-col bg-gray-800 h-1/4 w-1/2 rounded-2xl p-1 justify-between opacity-90">
    <div class="flex flex-col">
      <label for="title">List Name</label>
      <input id="title" type="text" placeholder="Placeholder..." v-model="title"
        class="bg-neutral text-primary rounded-xs p-1"
      />
    </div>
    <button class="bg-neutral text-primary rounded-2xl active:bg-gray-900" @click="createList">
      Create List
    </button>
  </div>
</template>

<style lang="css" scoped>

</style>
