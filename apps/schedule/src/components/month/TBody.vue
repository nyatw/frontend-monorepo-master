<template>
    <tbody>
        <TBodyRow
            v-for="(row, index) in monthStore.lineData"
            :key="row.employee_id"
            :row="row"
        />   
    </tbody>
</template>

<script setup>
import { useMonthViewStore } from '@/stores/schedule/view'
import TBodyRow from '@/components/month/TBodyRow.vue'

const monthStore = useMonthViewStore()
</script>