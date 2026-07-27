<template>
    <v-autocomplete
        autocomplete="off"
        :items="items"
        v-model="innerValue"
        variant="outlined"
        density="compact"
        :class="`mb-3 ${customClass}`"
        :label="label"
        :item-title="effectiveItemText"
        :item-value="effectiveItemValue"
        :multiple="multiple"
        :clearable="clearable"
        :chips="chips"
        :small-chips="smallChips"
        :deletable-chips="deletableChips"
        :rules="rules"
        :hide-details="hideDetails"
        :disabled="isDisabled"
        :loading="loading"
        @update:modelValue="onChange"
        @change="onChange"
        @focus="onFocus"
        :no-data-text="loading ? 'Идет загрузка...' : 'Нет данных...'"
        color="primary"
        :required="required"
    >
        <template v-if="withCheckboxes" #item="{ item, props: itemProps }">
            <v-list-item
                density="compact"
                :disabled="loading"
                v-bind="itemProps"
                :title="item.title"
                :value="item.value"
            >
                <template #prepend="{ isSelected, select }">
                    <v-list-item-action>
                        <v-checkbox
                            class="mx-1"
                            density="compact"
                            :model-value="isSelected"
                            @update:model-value="select"
                            color="primary"
                            hide-details
                        ></v-checkbox>
                    </v-list-item-action>
                </template>
            </v-list-item>
        </template>
        <template #item="{ props, item }">
            <v-list-item v-bind="props">
                <template v-if="item.raw.is_in_blacklist" #append>
                    <v-icon color="error" icon="mdi-alert" />
                </template>
            </v-list-item>
        </template>
    </v-autocomplete>
</template>

<script setup>
import { ref, computed, watch } from 'vue';

const props = defineProps({
    modelValue: [String, Number, Array],
    items: {
        type: Array,
        default: () => [],
    },
    customClass: {
        type: String,
        default: "",
    },
    label: {
        type: String,
        required: true,
    },
    itemText: {
        type: String,
        default: null,
    },
    itemValue: {
        type: String,
        default: null,
    },
    multiple: {
        type: Boolean,
        default: true,
    },
    clearable: {
        type: Boolean,
        default: true,
    },
    chips: {
        type: Boolean,
        default: true,
    },
    smallChips: {
        type: Boolean,
        default: true,
    },
    deletableChips: {
        type: Boolean,
        default: true,
    },
    rules: {
        type: Array,
        default: () => [],
    },
    required: {
        type: Boolean,
        default: false
    },
    hideDetails: {
        type: [Boolean, String],
        default: "auto",
    },
    disabled: {
        type: [Boolean, Function],
        default: false,
    },
    loading: {
        type: Boolean,
        default: false,
    },
    withCheckboxes: {
        type: Boolean,
        default: false,
    },
});

const emit = defineEmits(['update:modelValue', 'change', 'focus']);

const innerValue = ref(props.modelValue);

const effectiveItemText = computed(() => props.itemText ?? 'name');
const effectiveItemValue = computed(() => props.itemValue ?? 'id');

const isDisabled = computed(() => {
    return typeof props.disabled === 'function' ? props.disabled() : props.disabled;
});

watch(() => props.modelValue, (newVal) => {
    innerValue.value = newVal;
});

watch(innerValue, (newVal) => {
    emit('update:modelValue', newVal);
});

const onChange = (value) => {
    emit('change', value);
};

const onFocus = () => {
    emit('focus');
};

const isItemSelected = (item) => {
    const itemValue = item[effectiveItemValue.value];
    if (props.multiple) {
        return innerValue.value && innerValue.value.includes(itemValue);
    }
    return innerValue.value === itemValue;
};

</script>