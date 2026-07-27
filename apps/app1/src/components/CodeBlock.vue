<template>
    <v-alert :icon="false" border="start" variant="tonal" type="success">
        <code class="text-code">
            <slot></slot>
        </code>
    </v-alert>
</template>

<script setup></script>

<style scoped>
.text-code {
    color: #d4d4d4;
    padding: 12px 16px;
    border-radius: 6px;
    font-family: "Consolas", "Courier New", monospace;
    font-size: 14px;
    overflow-x: auto;
}
</style>
