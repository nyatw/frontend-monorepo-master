<template>
  <v-menu>
    <template #activator="{ props }">
      <v-text-field
        autocomplete="off"
        @keydown="handleKeyDown"
        :rules="combinedRules"
        color="primary"
        v-model="displayValue"
        v-bind="props"
        :label="label"
        prepend-inner-icon="mdi-calendar"
        variant="outlined"
        density="compact"
        hide-details="auto"
        @input="onDateUpdate"
        :disabled="disabled"
        required
        :error="error"
      ></v-text-field>
    </template>
    <vue-date-picker
      inline
      :month-picker="month"
      v-model="dateValue"
      auto-apply
      :enable-time-picker="showTime"
      :model-type="dynamicFormat"
      :format="dynamicFormat"
      :disabled="disabled"
      locale="ru"
    />
  </v-menu>
</template>

<script setup>
import { ref, computed, watch, nextTick } from "vue";
import VueDatePicker from "@vuepic/vue-datepicker";
import "@vuepic/vue-datepicker/dist/main.css";
import { useDate } from "@core";

const props = defineProps({
  showTime: {
    type: Boolean,
    default: false,
  },
  showSeconds: {
    type: Boolean,
    default: false,
  },
  month: {
    type: Boolean,
    default: false,
  },
  modelValue: {
    type: [String, Date],
    default: null,
  },
  label: {
    type: String,
    default: "",
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  error: {
    type: Boolean,
    default: false,
  },
  rules: {
    type: Array,
    default: () => [],
  },
});

const { parseDate } = useDate();

const emit = defineEmits(["update:modelValue", "validated"]);

const defaultRules = [
  (v) => (v && v.length >= 1) || "Необходимо заполнить",
  (v) => !!parseDate(v) || "Неверный формат"
];

const dynamicFormat = computed(() =>
  props.showSeconds 
      ? "dd.MM.yyyy HH:mm:ss" 
      : props.showTime 
          ? "dd.MM.yyyy HH:mm" 
          : props.month 
              ? "MM.yyyy" 
              : "dd.MM.yyyy"
);

const combinedRules = computed(() => [
  ...defaultRules,
  ...props.rules
]);

const dateValue = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
});

const displayValue = ref("");

watch(() => props.modelValue, (newVal) => {
  displayValue.value = formatDisplayValue(newVal);
}, { immediate: true });

function formatDisplayValue(value) {
  if (!value) return '';
  
  if (value instanceof Date) {
    return formatDate(value);
  }
  
  if (props.month && /^\d{2}\.\d{4}$/.test(value)) return value;
  if (!props.showTime && !props.month && /^\d{2}\.\d{2}\.\d{4}$/.test(value)) return value;
  if (props.showTime && /^\d{2}\.\d{2}\.\d{4} \d{2}:\d{2}$/.test(value)) return value;
  if (props.showSeconds && /^\d{2}\.\d{2}\.\d{4} \d{2}:\d{2}:\d{2}$/.test(value)) return value;
  
  const digits = value.replace(/[^\d]/g, '');
  
  if (props.month) {
    if (digits.length <= 2) return digits;
    return `${digits.slice(0, 2)}.${digits.slice(2, 6)}`;
  } 
  else if (props.showTime) {
    if (digits.length <= 2) return digits;
    if (digits.length <= 4) return `${digits.slice(0, 2)}.${digits.slice(2, 4)}`;
    if (digits.length <= 8) return `${digits.slice(0, 2)}.${digits.slice(2, 4)}.${digits.slice(4, 8)}`;
    if (digits.length <= 10) return `${digits.slice(0, 2)}.${digits.slice(2, 4)}.${digits.slice(4, 8)} ${digits.slice(8, 10)}`;
    return `${digits.slice(0, 2)}.${digits.slice(2, 4)}.${digits.slice(4, 8)} ${digits.slice(8, 10)}:${digits.slice(10, 12)}`;
  } 
  else if (props.showSeconds) {
    if (digits.length <= 2) return digits;
    if (digits.length <= 4) return `${digits.slice(0, 2)}.${digits.slice(2, 4)}`;
    if (digits.length <= 8) return `${digits.slice(0, 2)}.${digits.slice(2, 4)}.${digits.slice(4, 8)}`;
    if (digits.length <= 10) return `${digits.slice(0, 2)}.${digits.slice(2, 4)}.${digits.slice(4, 8)} ${digits.slice(8, 10)}`;
    if (digits.length <= 12) return `${digits.slice(0, 2)}.${digits.slice(2, 4)}.${digits.slice(4, 8)} ${digits.slice(8, 10)}:${digits.slice(10, 12)}`;
    return `${digits.slice(0, 2)}.${digits.slice(2, 4)}.${digits.slice(4, 8)} ${digits.slice(8, 10)}:${digits.slice(10, 12)}:${digits.slice(12, 14)}`;
  } 
  else {
    if (digits.length <= 2) return digits;
    if (digits.length <= 4) return `${digits.slice(0, 2)}.${digits.slice(2, 4)}`;
    return `${digits.slice(0, 2)}.${digits.slice(2, 4)}.${digits.slice(4, 8)}`;
  }
}

function formatDate(date) {
  if (!date || !(date instanceof Date)) return '';
  
  const pad = num => num.toString().padStart(2, '0');
  
  if (props.month) {
    return `${pad(date.getMonth() + 1)}.${date.getFullYear()}`;
  } 
  else if (props.showTime) {
    return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
  } 
  else if (props.showSeconds) {
    return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  } 
  else {
    return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}`;
  }
}

const handleKeyDown = (e) => {
  if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'v', 'с', 'ч', 'м'].includes(e.key.toLowerCase())) {
    return;
  }
  
  if (!/[0-9]|\.|Backspace|Delete|ArrowLeft|ArrowRight|ArrowUp|ArrowDown|Tab/.test(e.key)) {
    e.preventDefault();
  }
};

const onDateUpdate = (event) => {
  let value = displayValue.value;
  const cursorPos = event.target.selectionStart;
  const prevValue = displayValue.value;
  
  const digits = value.replace(/[^\d]/g, '');
  
  let newValue = formatDisplayValue(digits);
  
  let newCursorPos = cursorPos;
  if (prevValue.length < newValue.length) {
    const addedChars = newValue.length - prevValue.length;
    if (cursorPos >= newValue.length - addedChars) {
      newCursorPos += addedChars;
    }
  }
  displayValue.value = newValue;
  dateValue.value = newValue;
  
  nextTick(() => {
    event.target.setSelectionRange(newCursorPos, newCursorPos);
  });
};
</script>

<style scoped>
:deep(.dp__input_wrap) {
  box-sizing: inherit;
}
:deep(.dp__action_extra) {
  padding: 0;
}
</style>