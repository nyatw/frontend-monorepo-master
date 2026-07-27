<template>
    <v-card>
        <v-card-title>Уведомления</v-card-title>
        <v-card-text>
            <CodeBlock>
                import { Notification, useNotificationStore } from "@notification"
            </CodeBlock>
        </v-card-text>
        <v-card-actions>
            <v-btn
                v-for="item in types"
                :key="item.type"
                @click="notification.set({ [item.type]: item.label })"
                :color="item.type"
                variant="tonal"
            >
                {{ item.label }}
            </v-btn>
        </v-card-actions>
    </v-card>
</template>

<script setup>
import { useNotificationStore } from "@notification";
import CodeBlock from "./CodeBlock.vue";

const notification = useNotificationStore();

const types = [
    { type: "success", label: "Успех" },
    { type: "info", label: "Информируем" },
    { type: "warning", label: "Предупреждение" },
    { type: "error", label: "Ошибка" },
];
</script>
