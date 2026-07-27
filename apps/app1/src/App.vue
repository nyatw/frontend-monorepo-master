<template>
    <v-app theme="dark">
        <Progress />
        <Notification />
        <v-main>
            <v-container>
                <div class="text-h5 text-uppercase mb-4"> app1 test </div>

                <v-row>
                    <v-col cols="auto">
                        <CardNotification />
                    </v-col>
                    <v-col cols="auto">
                        <CardProgress />
                    </v-col>
                </v-row>
            </v-container>
        </v-main>
    </v-app>
</template>

<script setup>
import { Progress } from "@progress";
import { Notification } from "@notification";

import CardNotification from "./components/CardNotification.vue";
import CardProgress from "./components/CardProgress.vue";
</script>
