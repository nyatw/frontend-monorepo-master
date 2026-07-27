<template>
    <v-btn size="small" rounded="0" @click="dateStore.changePeriod(-1)" height="100%">
        <v-icon icon="mdi-chevron-left"></v-icon>
    </v-btn>
    <v-btn rounded="0" height="100%">
        {{ dateStore.selectDate }}
        <v-menu v-model="menu" activator="parent">
            <VueDatePicker
                inline
                locale="ru"
                v-model="pickerDate"
                :month-picker="dateStore.monthPicker"
                :enable-time-picker="false"
                auto-apply
                :format="dateStore.monthPicker ? 'MM.yyyy' : 'dd.MM.yyyy'"
                :model-type="dateStore.monthPicker ? 'MM.yyyy' : 'dd.MM.yyyy'"
            />
        </v-menu>
    </v-btn>
    <v-btn size="small" rounded="0" @click="dateStore.changePeriod(1)" height="100%">
        <v-icon icon="mdi-chevron-right"></v-icon>
    </v-btn>
</template>

<script setup>
import { ref } from "vue"
import { useDateConfigStore } from "@/stores/_params";
import { computed } from "vue";
import VueDatePicker from "@vuepic/vue-datepicker";
import "@vuepic/vue-datepicker/dist/main.css";

const dateStore = useDateConfigStore();

const menu = ref(false);

const pickerDate = computed({
    get: () => {
        if (!dateStore.selectDate) return new Date();
        return dateStore.selectDate;
    },
    set: (date) => {
        if (!date) return;
        dateStore.selectDate = date;
        menu.value = false;
    },
});
</script>

<style scoped>
:deep(.dp__menu.dp__relative) {
    border-radius: 0 !important;
}
</style>
