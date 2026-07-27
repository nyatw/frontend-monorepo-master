<template>
    <div>
        <date-time-picker
            v-model="selectedStartDate"
            label="Дата с"
            :rules="dataRules"
        />
    </div>
    <div class="my-3">
        <date-time-picker
            v-model="selectedEndDate"
            label="Дата по"
            :rules="dataRules"
        />
    </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useDate } from "@core";

const props = defineProps({
    startDate: {
        type: [String, Date],
        default: null
    },
    endDate: {
        type: [String, Date],
        default: null
    }
})

const { parseDate } = useDate();

const emit = defineEmits(['update:startDate', 'update:endDate'])

const selectedStartDate = ref(props.startDate)
const selectedEndDate = ref(props.endDate)

const dataRules = ref([
    // () => {
    //     if (!selectedStartDate.value || !selectedEndDate.value) return true;
    //     const start = parseDate(selectedStartDate.value);
    //     const end = parseDate(selectedEndDate.value);
    //     return start <= end || 'Дата начала должна быть раньше даты окончания'
    // }
])

watch(() => props.startDate, (newVal) => {
    selectedStartDate.value = newVal
})

watch(() => props.endDate, (newVal) => {
    selectedEndDate.value = newVal
})

watch(selectedStartDate, (newVal) => {
    emit('update:startDate', newVal)
})

watch(selectedEndDate, (newVal) => {
    emit('update:endDate', newVal)
})

// watch(
//     () => [selectedStartDate.value, selectedEndDate.value],
//     ([newStart, newEnd], [oldStart, oldEnd]) => {
//         if (!newStart || !newEnd) return;
        
//         const start = parseDate(newStart);
//         const end = parseDate(newEnd);
        
//         if (start && end && start <= end && end >= start) {
//
//         }
//     }
// );
</script>