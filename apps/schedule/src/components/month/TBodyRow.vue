<template>
    <tr class="data-row">
        <td class="fio-cell">
            <div class="fio-content">
                <span class="fio-name">{{ row.fio }}</span>
            </div>
        </td>

        <td class="data-cell">{{ data.yearPlan }}</td>
        <td class="data-cell">{{ data.yearDeviation }}</td>
        <td class="data-cell">{{ data.yearFact }}</td>
        <td class="data-cell">{{ data.monthPlan }}</td>
        <td class="data-cell">{{ data.monthDeviation }}</td>
        <td class="data-cell">{{ data.monthFactTabel }}</td>
        <td class="data-cell">{{ data.monthFact }}</td>

        <TdCell
            v-for="(day, dayIndex) in days"
            :key="dayIndex"
            :day="day"
            :shifts="row.shifts"
        />
    </tr>
</template>

<script setup>
import { useGenerated } from '@core'
import { useScheduleCalculations } from '@/composables/month/useScheduleCalculations'

import { computed } from 'vue'
import { useDateConfigStore } from '@/stores/_params'

import TdCell from '@/components/month/TdCell.vue'

const props = defineProps({
    row: {
        type: Object,
        required: true
    }
})

const dateConfig = useDateConfigStore()
const { generatedDays } = useGenerated()
const { calculateRowData } = useScheduleCalculations()

// computed
const days = computed(() => {
    if (!dateConfig.selectDate) return []
    return generatedDays(dateConfig.selectDate)
})

const data = computed(() => calculateRowData(props.row))

</script>

<style scoped>
.data-row {
    transition: background 0.2s ease;
}

.data-row:hover,
.data-row:hover .fio-cell {
    background: #f3f3f3;
}

.data-row:nth-child(even) {
    background: #fafafa;
}

.data-row:nth-child(even):hover {
    background: #f1f5f9;
}

.fio-cell {
    width: 160px;
    min-width: 160px;
    max-width: 160px;
    padding: 4px 8px;
    border: 1px solid #e5e7eb;
    border-right-color: #d8dce2;
    border-right-width: 2px;
    background: #f8fafc;
    position: sticky;
    left: 0;
    z-index: 1;
}

.fio-name {
    font-weight: 400;
    color: #1e293b;
    font-size: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    display: block;
}

.data-cell {
    width: 32px;
    min-width: 32px;
    max-width: 32px;
    height: 48px;
    padding: 2px;
    text-align: center;
    border: 1px solid #e5e7eb;
    font-size: 10px;
    color: #374151;
    box-sizing: border-box;
}
.data-cell:nth-child(8) {
    border-right-width: 2px;
    border-right-color: #d8dce2;
}
</style>