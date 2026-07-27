<template>
    <div class="table-wrapper" cellspacing="0">
        <table class="schedule-table">
            <THead />
            <TBody />
        </table>
    </div>
</template>

<script setup>
import THead from "@/components/month/THead.vue";
import TBody from "@/components/month/TBody.vue";
</script>

<style scoped>
.table-wrapper {
    width: 100%;
    overflow-x: auto;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.schedule-table {
    width: max-content;
    min-width: 100%;
    table-layout: fixed;
    border-collapse: collapse;
    font-size: 12px;
    background: #ffffff;
}
</style>
