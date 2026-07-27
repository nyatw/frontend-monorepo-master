import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useProgressStore = defineStore('progress', () => {
    // State
    const current = ref(0);
    const total = ref(0);
    const isLoading = ref(false);

    // Getters
    const percent = computed(() => {
        return total.value > 0 
            ? Math.round((current.value / total.value) * 100) 
            : 0
    })

    // Actions
    function increment() {
        current.value += 1
    }

    function reset() {
        current.value = 0
        total.value = 0
        isLoading.value = false
    }

    function init(val) {
        reset()
        if (val) {
            total.value = val
        } else {
            isLoading.value = true
        }
    }
    return {
        // State
        current,
        total,
        isLoading,
        // Getters
        percent,
        // Actions
        increment,
        reset,
        init,
    }
})