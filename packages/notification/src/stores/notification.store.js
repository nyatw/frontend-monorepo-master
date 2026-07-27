import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useGenerated } from '@core'

export const useNotificationStore = defineStore('notification', () => {
    const { generatedId } = useGenerated();
    // State
    const items = ref([]);

    // Actions
    function set(payload) {
        const item = {
            id: generatedId(), 
            message: null,
            type: null,
        }
        
        if (payload.success) {
            item.type = 'success';
            item.message = payload.success;
        } else if (payload.error) {
            item.type = 'error';
            item.message = payload.error;
        } else if (payload.warning) {
            item.type = 'warning';
            item.message = payload.warning;
        } else if (payload.info) {
            item.type = 'info';
            item.message = payload.info;
        }
        items.value.push(item)

        if (item.type === 'success' || item.type === 'info') {
            setTimeout(() => {
                removeById(item.id)
            }, 2000)
        }
        
        return item.id
    }

    function removeById(id) {
        const index = items.value.findIndex(item => item.id === id)
        if (index !== -1) {
            items.value.splice(index, 1)
        }
    }

    function close(key) {
        items.value.splice(key, 1)
    }

    return {
        // State
        items,
        // Actions
        set,
        close,
    }
})