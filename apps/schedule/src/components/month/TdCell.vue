<!-- components/month/TdCell.vue -->
<template>
    <td
        class="day-cell"
        :class="cellClasses"
        @click="$emit('click', shift)"
    >
        <div class="shift-info" v-if="shift">
            <span class="shift-start">{{ shift.shift_start }}</span>
            <span class="shift-end">{{ shift.shift_end }}</span>
            <span class="shift-duration">{{ formatDuration(shift.shift_duration) }} ч</span>
        </div>
    </td>
</template>

<script setup>
import { useCustomDate } from '@core'
import { computed } from 'vue'

const useDate = useCustomDate()

const props = defineProps({
    day: {
        type: Date,
        required: true
    },
    shifts: {
        type: Array,
        default: () => []
    }
})

defineEmits(['click'])

const formatDuration = (duration) => {
    const num = parseFloat(duration)
    return Number.isInteger(num) ? num : num.toFixed(1)
}

const shift = computed(() => {
    if (!props.shifts?.length || !props.day) return null
    // const year = props.day.getFullYear()
    // const month = String(props.day.getMonth() + 1).padStart(2, '0')
    // const dayNum = String(props.day.getDate()).padStart(2, '0')
    const dateStr = useDate.getDate(props.day).date
    return props.shifts.find(s => s.start_date === dateStr) || null
})

const cellClasses = computed(() => {
    const classes = []
    if (shift.value) {
        classes.push(`has-shift-${shift.value.type}`)
    } else {
        const isWeekend = props.day.getDay() === 0 || props.day.getDay() === 6
        if (isWeekend) classes.push('weekend')
    }
    return classes
})
</script>

<style scoped>
.day-cell {
    width: 32px;
    min-width: 32px;
    max-width: 32px;
    height: 48px;
    /* padding: 2px; */
    text-align: center;
    border: 1px solid rgba(40, 40, 40, 0.1);
    font-size: 10px;
    color: #ffffff;
    box-sizing: border-box;
    cursor: pointer;
    transition: all 0.15s ease;
    vertical-align: middle;
}

.day-cell.weekend {
    background: #fee2e2;
    color: #ef4444;
}

.day-cell.has-shift-1 {
    background: #2f96ea;
}
.day-cell.has-shift-2 {
    background: #6b18ad;
}
.day-cell.has-shift-3 {
    background: #691313;
}
.day-cell.has-shift-4 {
    background: #ff98cc;
}
.day-cell.has-shift-5 {
    background: #24547b;
}

/* :root {
    --main: #2f96ea;
    --twink: #23d9b0;
    --accent: #fc0;
    --danger: #fd461b;
} */

.shift-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1px;
    line-height: 1.3;
}

.shift-start,
.shift-end {
    font-size: 9px;
    font-weight: 400;
}

.shift-duration {
    font-size: 9px;
    font-weight: 700;
    color: #ffffff;
}
</style>