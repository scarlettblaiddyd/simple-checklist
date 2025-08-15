import { ref , watch} from 'vue'
import { defineStore } from 'pinia'
import type ListItem from '../types/listItem'
import debounce from 'lodash.debounce'

export const useListStore = defineStore('list', () => {
  const listMap = ref<Map<string, ListItem[]>>(new Map<string, ListItem[]>())
  const localMap = localStorage.getItem('listMap')
  if(localMap) {
    try {
      console.log("Loading old map")
      listMap.value = new Map(JSON.parse(localMap))
    } catch(e) {
      console.log("Whoops")
      console.error(e)
    }
  }

  // Persist map to local storage, debounced
  // TODO: Indicate to user that lists have been saved?
  watch(listMap.value, debounce(() => {
    console.log('here')
    console.log(listMap.value)
    const parsed = JSON.stringify(Array.from(listMap.value.entries()))
    console.log(parsed)
    localStorage.setItem('listMap', parsed)
    console.log('saved to localstorage')
  }, 3000))


  function printLists() {
    console.log("printing lists")
    for(const [title, list] of listMap.value) {
      console.log(`Title: ${title}`)
      console.log(list)
      console.log('\n')
    }
  }

  function createList(title: string) : string {
    const newList : ListItem[] = []

    if(!title) {
      title = "Untitled"
    }

    let finalTitle = title
    let dupeTitleCount = 0
    if(listMap.value.has(title)) {
      dupeTitleCount = 1
      let titleCandidate = `${title} (${dupeTitleCount})`
      while(listMap.value.has(titleCandidate)) {
          titleCandidate = `${title} (${++dupeTitleCount})`
      }
      finalTitle = titleCandidate
    }

    listMap.value.set(finalTitle, newList)
    return finalTitle
  }

  function deleteList(title: string) {
    listMap.value.delete(title)
  }

  function sortList(title: string) {
    const unsorted = listMap.value.get(title)
    if(!unsorted) return
    listMap.value.set(title, unsorted.sort((a, b) => {
      if(a.complete === b.complete) { // If both are complete or incomplete, then don't change their order
        return 0
      } else if(a.complete) { // if a is complete, put it after b
        return 1
      } else {
        return -1
      }
    }))
  }


  return {
    listMap,
    printLists,
    createList,
    deleteList,
    sortList,
  }
})
