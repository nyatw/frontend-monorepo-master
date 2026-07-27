import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from "@core";
import { useNotificationStore } from '@notification';

export const useDayViewStore = defineStore('day-view', () => {
    const notification = useNotificationStore();

    // Константы
    const PATH = "schedule/"

    // State
    const lineData = ref([])
    const agentData = ref([])
    const planData = ref(null)

    // Actions
    async function getPlan(payload) {
        planData.value = null
        try {
            const path = `${PATH}get_plan_by_day`
            const response = await api.sendData(path, payload)

            if('error' in response){
                planData.value = null
                notification.set({error: 'Ошибка загрузки плана операторов'})
                return;
            }

            planData.value = response
        } catch (err) {
            console.error(err)
            notification.set({error: err})
        }
    }

    async function getLine(payload) {
        lineData.value = []
        try {
            const path = `${PATH}get_staff_by_day`
            const response = await api.sendData(path, payload)

            if('error' in response){
                lineData.value = []
                notification.set({error: 'Ошибка загрузки графика'})
                return;
            }

            lineData.value = response
        } catch (err) {
            console.error(err)
            notification.set({error: err})
        }
    }

    return {
        //state
        lineData,
        planData,
        // Actions
        getPlan,
        getLine
    }
})