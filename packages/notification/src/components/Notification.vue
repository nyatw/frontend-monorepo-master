<template>
    <div class="notification-container" v-if="notification.items.length">
        <v-list width="400px" bg-color="transparent">
            <v-list-item
                width="100%"
                class="px-0"
                color="transparent"
                :key="key"
                v-for="(item, key) in notification.items"
            >
                <v-alert
                    border="start"
                    width="100%"
                    :type="item.type"
                    :text="item.message"
                >
                <!-- :icon="setIcon(item.type)" -->
                    <template v-slot:close>
                        <v-btn @click="notification.close(key)" icon>
                            <v-icon> mdi-close </v-icon>
                        </v-btn>
                    </template>
                </v-alert>
            </v-list-item>
        </v-list>
    </div>
</template>

<script setup>
import { useNotificationStore } from '@notification'
const notification = useNotificationStore();
</script>

<style scoped>
.notification-container {
    position: absolute;
    max-height: 100vh;
    top: 48px;
    right: 16px;
    /* overflow-y: scroll; */
    z-index: 99999;
}
</style>