<template>
    <v-card>
        <v-card-title>Прогресс/лоадер</v-card-title>
        <v-card-text>
            <CodeBlock>
                import { Progress, useProgressStore } from "@progress"
            </CodeBlock>
        </v-card-text>
        <v-card-actions>
            <v-btn variant="tonal" color="primary" @click="startProgress(5)"> progress </v-btn>
            <v-btn variant="tonal" color="secondary" @click="startLoader"> loader </v-btn>
        </v-card-actions>
    </v-card>
</template>

<script setup>
import { useProgressStore } from "@progress";
import CodeBlock from "./CodeBlock.vue";

const progress = useProgressStore();

function startProgress(total) {
    progress.init(total);
    tick();
}

function tick() {
    if (progress.current >= progress.total) return;

    setTimeout(() => {
        progress.increment();
        tick();
    }, 1000);
}

function startLoader() {
    progress.init();

    setTimeout(() => {
        progress.reset();
    }, 3000);
}
</script>
