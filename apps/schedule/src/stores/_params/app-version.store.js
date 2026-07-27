import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from "@core";

export const useAppVersionStore = defineStore('app_version', () => {
    // Константы
    const STORAGE_KEY = 'appVersion'
    const PATH = "app_versions/"

    //defaults
    const app_id = 1
    const defaultParams = {
        app_name: "",
        app_version: ""
    }

    // State
    const latestAppVersion = ref({ ...defaultParams })
    const storageRemoveList = [
        'storageLineConfigParams',
        'authData',
        'appVersion',
        'ownMonthFilter',
        'ownDateFilter',
        'nextDate'
    ]
    // Actions
    function initLatestAppVersionInStorage(obj) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(obj || defaultParams))
            latestAppVersion.value = obj || { ...defaultParams }
        } catch (err) {
            console.error(err)
        }
    }
    function checkAppVersion(obj) {
        const storedVersion = localStorage.getItem(STORAGE_KEY)

        if (!storedVersion) {
            initLatestAppVersionInStorage(obj || latestAppVersion.value)
            return
        }

        try {
            const appVersionStorageObj = JSON.parse(storedVersion)
            const currentVersion = obj || latestAppVersion.value

            if (
                !appVersionStorageObj?.app_version ||
                !currentVersion?.app_version ||
                appVersionStorageObj.app_version !== currentVersion.app_version
            ) {
                storageRemoveList.forEach((item) => {
                    console.warn('localStorage.removeItem', item)
                    localStorage.removeItem(item)
                })

                localStorage.setItem(STORAGE_KEY, JSON.stringify(currentVersion))
            } else {
                console.log("%cВерсия ОК!", "color: green; font-weight: bold;")
            }
        } catch (err) {
            console.error(err)
            storageRemoveList.forEach((item) => {
                localStorage.removeItem(item)
            })
        }
    }

    async function getLatestAppVersion() {
        try {
            const path = `${PATH}get_app_version`
            const response = await api.sendData(path, { app_id })

            latestAppVersion.value = response || { ...defaultParams }

            checkAppVersion(latestAppVersion.value)

            localStorage.setItem(STORAGE_KEY, JSON.stringify(latestAppVersion.value))

            return latestAppVersion.value
        } catch (err) {
            console.error(err)
            latestAppVersion.value = { ...defaultParams }
        }
    }

    return {
        // Actions
        getLatestAppVersion,
    }
})