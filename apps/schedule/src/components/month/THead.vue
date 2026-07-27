<template>
    <thead>
        <tr>
            <th rowspan="2" class="fio-header">ФИО</th>
            <th colspan="3" class="year-header">Часы, год</th>
            <th colspan="4" class="month-header">Часы, месяц</th>

            <th
                rowspan="2"
                class="day-header"
                v-for="(day, index) in days"
                :key="index"
                :style="dayStyles(day)"
            >
                <div class="day-content">
                    <span class="day-number">{{ day.getDate() }}</span>
                    <span class="day-name">{{ getDayName(day.getDay()) }}</span>
                </div>
            </th>
        </tr>
        <tr>
            <th class="sub-header">План</th>
            <th class="sub-header">Откл</th>
            <th class="sub-header">Факт</th>
            <th class="sub-header">План</th>
            <th class="sub-header">Откл</th>
            <th class="sub-header">Факт табель</th>
            <th class="sub-header">Факт</th>
        </tr>
    </thead>
</template>

<script setup>
import { computed } from 'vue'
import { useDateConfigStore } from '@/stores/_params'
import { useGenerated } from '@core'

const dateConfig = useDateConfigStore();
const { generatedDays } = useGenerated();

const getDayName = (dayIndex) => {
    const days = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
    return days[dayIndex]
}

const dayStyles = (day) => {
    const isWeekend = day.getDay() === 0 || day.getDay() === 6
    return {
        color: isWeekend ? '#ef4444' : '#374151',
        background: isWeekend ? '#fef2f2' : 'transparent',
    }
}

const days = computed(() => {
    if (!dateConfig.selectDate) return []
    return generatedDays(dateConfig.selectDate)
})
</script>

<style scoped>
thead {
    background-color: #fff;
    position: sticky;
    top: 0;
    z-index: 20;
}
.schedule-table th {
    padding: 8px 6px;
    text-align: center;
    border: 1px solid #d8dce2;
    font-weight: 600;
    white-space: wrap;
}

.year-header,
.month-header {
    background: #e5e7eb;
    color: #1e293b;
    font-size: 12px;
}

th.fio-header {
    width: 160px;
    min-width: 160px;
    max-width: 160px;
    background: #f8fafc;
    color: #1e293b;
    z-index: 2;
    text-align: left;
    vertical-align: bottom;
    border-right-width: 2px!important;
    border-right-color: #d8dce2!important;
    border-bottom-width: 2px!important;
    border-bottom-color: #d8dce2!important;
}

.day-header,
.sub-header {
    width: 32px;
    min-width: 32px;
    max-width: 32px;
    padding: 4px 2px;
    text-align: center;
    border: 1px solid #e5e7eb;
    font-size: 10px;
    font-weight: 600;
    white-space: wrap;
    border-bottom-width: 2px!important;
    border-bottom-color: #d8dce2!important;
}
.month-header,
.sub-header:last-child {
    border-right-width: 2px!important;
    border-right-color: #d8dce2!important;
}
.day-header:hover {
    background: #f1f5f9 !important;
    z-index: 1;
}

.day-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
}

.day-number {
    font-size: 14px;
    font-weight: 700;
}

.day-name {
    font-size: 10px;
    font-weight: 400;
    opacity: 0.7;
}
</style>