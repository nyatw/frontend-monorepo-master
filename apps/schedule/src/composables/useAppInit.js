import { useStorageStore, useAppVersionStore, useReferenceStore, useDateConfigStore } from '@/stores/_params'
import { useMonthViewStore, useDayViewStore } from '@/stores/schedule/view'
import { useProgressStore } from '@progress'
import { watch } from 'vue'

let isInitialized = false

export function useAppInit() {
    const appVersion = useAppVersionStore()
    const progress = useProgressStore()
    const reference = useReferenceStore()
    const storage = useStorageStore()
    const dateConfig = useDateConfigStore()
    const month = useMonthViewStore()
    const day = useDayViewStore()

    watch(
        () => [dateConfig.currentRout, dateConfig.selectDate],
        async ([newRout, newDate], [oldRout, oldDate]) => {
            if (isInitialized && (newRout !== oldRout || newDate !== oldDate)) {
                await getSchedule()
            }
        }
    )

    async function initializeApp() {
        progress.isLoading = true
        try {
            await appVersion.getLatestAppVersion()
            
            reference.getReference()
            reference.getLineConfigParams()
            
            storage.loadStorageLineConfigParams()
            
            isInitialized = true
            await getSchedule()
        } catch (err) {
            console.error(err)
            isInitialized = false
        }
    }

    async function getSchedule() {
        if (!isInitialized) return
        if (!progress.isLoading) progress.isLoading = true
        
        storage.saveStorageLineConfigParams()
        
        const config = storage.storageLineConfigParams

        if (!config || Object.keys(config).length === 0) {
            console.warn('Ошибка LS')
            progress.isLoading = false
            return
        }

        try {
            switch (dateConfig.currentRout) {
                case 'month':
                    await Promise.all([
                        month.getPlan(config),
                        month.getLine(config)
                    ])
                    break
                case 'day':
                    await Promise.all([
                        day.getPlan(config),
                        day.getLine(config)
                    ])
                    break
            }
        } catch (err) {
            console.error(err)
        } finally {
            progress.isLoading = false
        }
    }
    
    return {
        initializeApp
    }
}