import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from "@core";

export const useReferenceStore = defineStore('reference', () => {
    // Константы
    const PATH = "schedule_params/"

    // State
    const reference = ref({})
    const lineConfigParams = ref({})

    // Actions
    async function getReference() {
        try {
            const path = `${PATH}get_reference`
            const response = await api.getData(path)
            reference.value = response
        } catch (err) {
            console.error(err)
        }
    }
    async function getLineConfigParams() {
        try {
            const path = `${PATH}get_params`
            const response = await api.getData(path)
            lineConfigParams.value = response
        } catch (err) {
            console.error(err)
        }
    }

    return {
        // Actions
        getReference,
        getLineConfigParams
    }
})