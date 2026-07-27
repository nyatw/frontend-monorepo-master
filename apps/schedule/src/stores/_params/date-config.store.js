import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useCustomDate } from '@core'

export const useDateConfigStore = defineStore('date-config', () => {
    const { getDate, nextDate } = useCustomDate()

    // Константы
    const LSDATE = 'ls-date'
    const scheduleTypes = {
        month: { name: 'Месяц', value: 'month' },
        day: { name: 'День', value: 'day' },
        personal: { name: 'Персональный', value: 'personal' }
    }

    // State
    const currentRout = ref(null)
    const currentTypeSchedule = ref(scheduleTypes.month)
    const monthPicker = ref(true)
    const selectDate = ref(getDate().month)

    // Actions
    function setConfig(config) {
        currentRout.value = config
        
        const schedule = Object.values(scheduleTypes).find(s => s.value === config)
        if (schedule) {
            currentTypeSchedule.value = schedule
        } else {
            currentTypeSchedule.value = null
        }

        monthPicker.value = config !== 'day'

        selectDate.value = monthPicker.value ? getDate().month : getDate().date
    }

    function changePeriod(num) {
        const format = monthPicker.value ? 'mmyy' : 'ddmmyy'
        selectDate.value = nextDate(selectDate.value, num, format)
    }

    return {
        // State
        currentRout,
        currentTypeSchedule,
        monthPicker,
        selectDate,
        // Actions
        setConfig,
        changePeriod
    }
})