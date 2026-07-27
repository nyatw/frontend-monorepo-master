import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useDateConfigStore } from '@/stores/_params'

export const useStorageStore = defineStore('storage', () => {
  const STORAGE_KEY = 'storageLineConfigParams'

  const defaultParams = { 
    units: [],
    subdivisions: [],
    posts: [],
    customSkillgroups: [],
    timeZone: {
        value: 0
    },
    dateFilter: null
  }

  const storageLineConfigParams = ref({ ...defaultParams })

  // Getters
  const dateFilter = computed(() => {
    const dateConfig = useDateConfigStore()
    const date = dateConfig.selectDate
    
    if (!date) return null
    
    if (date.split('.').length === 2) {
      return `02.${date}`
    }
    
    return date
  })

  function loadStorageLineConfigParams() {
    try {
      const storedData = localStorage.getItem(STORAGE_KEY)
      
      if (storedData) {
        storageLineConfigParams.value = JSON.parse(storedData)
        storageLineConfigParams.value.dateFilter = dateFilter.value
      } else {
        storageLineConfigParams.value = {
          ...defaultParams,
          dateFilter: dateFilter.value
        }
      }
    } catch (err) {
      console.error(err)
      storageLineConfigParams.value = { ...defaultParams }
    }
  }
  
  function saveStorageLineConfigParams(params) {
    try {
      if (params) {
        storageLineConfigParams.value = { 
          ...storageLineConfigParams.value, 
          ...params 
        }
      }
      storageLineConfigParams.value.dateFilter = dateFilter.value
      localStorage.setItem(STORAGE_KEY, JSON.stringify(storageLineConfigParams.value))
    } catch (err) {
      console.error(err)
    }
  }
  
  function clearStorageLineConfigParams() {
    try {
      storageLineConfigParams.value = { ...defaultParams }
      localStorage.removeItem(STORAGE_KEY)
    } catch (err) {
      console.error(err)
    }
  }

  return {
    storageLineConfigParams,
    loadStorageLineConfigParams,
    saveStorageLineConfigParams,
    clearStorageLineConfigParams
  }
})