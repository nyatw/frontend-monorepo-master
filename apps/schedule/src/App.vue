<template>
    <v-app>
        <Notification />
        <Progress />
        <SiteHeader />
        <v-main class="bg-grey-lighten-2">
            <v-container class="main-container" fluid>
                <router-view />
            </v-container>
        </v-main>
    </v-app>
</template>

<script setup>
import { Progress } from "@progress"
import { Notification } from "@notification"

import SiteHeader from "@/components/_support/navigation/SiteHeader.vue";

import { onMounted } from "vue";
import { useAppInit } from "@/composables/useAppInit.js";

const { initializeApp } = useAppInit();

onMounted(async () => {
    try {
        await initializeApp();
    } catch (err) {
        console.error(err);
    }
});
</script>

<style scoped>
.main-container {
    height: calc(100vh - 48px);
    overflow-y: auto;
    top: 0;
    position: relative;
}
</style>