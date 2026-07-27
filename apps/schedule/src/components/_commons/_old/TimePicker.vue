<template>
    <td style="border-bottom: 1px solid #5a5a5a" rowspan="3" :class="{ error: error }">
		<div class="d-flex flex-column align-center" style="cursor: pointer">
			<template v-if="props.from && props.to">
                <span>{{ formatTime(displayFrom) }}</span>
                <span>-</span>
                <span>{{ formatTime(displayTo) }}</span>
                <v-icon>mdi-chevron-down</v-icon>
			</template>
			<span v-else>-</span>
		</div>
		<v-menu
			v-model="showMenu"
			:close-on-content-click="false"
			min-width="auto"
			activator="parent"
		>
			<v-card theme="dark">
				<v-card-text class="pa-4">
					<div class="d-flex align-center justify-space-between">
						<div class="time-selector">
							<div class="d-flex align-center">
								<v-select
									v-model="localFrom.hours"
									:items="hours"
									density="compact"
									variant="outlined"
									hide-details
									@update:model-value="validateTimeRange"
								></v-select>
								<span class="mx-2">:</span>
								<v-select
									v-model="localFrom.minutes"
									:items="minutes"
									density="compact"
									variant="outlined"
									hide-details
									@update:model-value="validateTimeRange"
								></v-select>
							</div>
						</div>

						<v-icon class="mx-4">mdi-arrow-right</v-icon>

						<div class="time-selector">
							<div class="d-flex align-center">
								<v-select
									v-model="localTo.hours"
									:items="hours"
									density="compact"
									variant="outlined"
									hide-details
									@update:model-value="validateTimeRange"
								></v-select>
								<span class="mx-2">:</span>
								<v-select
									v-model="localTo.minutes"
									:items="minutes"
									density="compact"
									variant="outlined"
									hide-details
									@update:model-value="validateTimeRange"
								></v-select>
							</div>
						</div>
					</div>

					<v-alert
						v-if="errorMessage"
						type="error"
						density="compact"
						class="mt-4"
					>
						{{ errorMessage }}
					</v-alert>
				</v-card-text>

				<v-card-actions class="pa-4">
					<v-spacer></v-spacer>
                    <v-btn color="error" @click="deletedTime" :disabled="!!errorMessage">
						Удалить
					</v-btn>
					<v-btn color="primary" @click="applyTime" :disabled="!!errorMessage">
						Применить
					</v-btn>
				</v-card-actions>
			</v-card>
		</v-menu>
    </td>
</template>

<script setup>
import { ref, computed, watch } from "vue";
// import { useStore } from '@/stores/company.store';
import { useDate } from "@core";

// const store = useStore();
const { nextDay } = useDate();

const props = defineProps({
    from: {
        type: String,
        default: null,
    },
    to: {
        type: String,
        default: null,
    },
	curdate: {
		type: String,
		default: null
	},
    error: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits(["update:from", "update:to", "sendDate"]);

const errorMessage = ref("");
const showMenu = ref(false);

const hours = Array.from({ length: 24 }, (_, i) => ({
    title: i.toString().padStart(2, "0"),
    value: i,
}));
const minutes = [
    { title: "00", value: 0 },
    { title: "30", value: 30 },
];

const parseTime = (dateTimeString) => {
    if (!dateTimeString) return { hours: 0, minutes: 0 };

    try {
        const timePart = dateTimeString.split(" ")[1];
        if (!timePart) return { hours: 0, minutes: 0 };

        const [hours, minutes] = timePart.split(":").map(Number);
        return {
            hours: !isNaN(hours) ? hours : 0,
            minutes: !isNaN(minutes) ? (minutes === 30 ? 30 : 0) : 0,
        };
    } catch (e) {
        return { hours: 0, minutes: 0 };
    }
};

const formatToDateTime = (time, originalDateTime) => {
    if (!originalDateTime) {
        return `${props.curdate} ${time.hours
            .toString()
            .padStart(2, "0")}:${time.minutes.toString().padStart(2, "0")}`;
    }

    const [datePart] = originalDateTime.split(" ");
    return `${datePart} ${time.hours
        .toString()
        .padStart(2, "0")}:${time.minutes.toString().padStart(2, "0")}`;
};

const formatTime = (time) => {
    if (!time) return "00:00";
    return `${time.hours.toString().padStart(2, "0")}:${time.minutes
        .toString()
        .padStart(2, "0")}`;
};

const displayFrom = computed(() => parseTime(props.from));
const displayTo = computed(() => parseTime(props.to));

const localFrom = ref(parseTime(props.from));
const localTo = ref(parseTime(props.to));

watch(
    () => props.from,
    (newVal) => {
        if (newVal !== undefined && newVal !== null) {
            localFrom.value = parseTime(newVal);
        }
    },
    { immediate: true }
);

watch(
    () => props.to,
    (newVal) => {
        if (newVal !== undefined && newVal !== null) {
            localTo.value = parseTime(newVal);
        }
    },
    { immediate: true }
);

const validateTimeRange = () => {
    if (!localFrom.value || !localTo.value) {
        errorMessage.value = "Некорректное время";
        return false;
    }

    const fromHours = localFrom.value.hours ?? 0;
    const fromMinutes = localFrom.value.minutes ?? 0;
    const toHours = localTo.value.hours ?? 0;
    const toMinutes = localTo.value.minutes ?? 0;

    const fromTotal = fromHours * 60 + fromMinutes;
    const toTotal = toHours * 60 + toMinutes;

    if (toHours === 0 && toMinutes === 0) {
        errorMessage.value = "";
        return true;
    }

    if (fromTotal >= toTotal) {
        errorMessage.value = 'Время "От" должно быть меньше времени "До"';
        return false;
    }

    errorMessage.value = "";
    return true;
};
const deletedTime = () => {
    emit("update:from", null);
    emit("update:to", null);
    showMenu.value = false;
}
const applyTime = () => {
    if (validateTimeRange() && localFrom.value && localTo.value) {
        let fromDateTime, toDateTime;

        if (localTo.value.hours === 0 && localTo.value.minutes === 0) {
            const nextDayFormatted = nextDay(props.curdate)
            fromDateTime = formatToDateTime(localFrom.value, props.from);
            toDateTime = `${nextDayFormatted} 00:00`;
        } else {
            fromDateTime = formatToDateTime(localFrom.value, props.from);
            toDateTime = formatToDateTime(localTo.value, props.from);
        }
        emit("update:from", fromDateTime);
        emit("update:to", toDateTime);
        showMenu.value = false;
    }
};

localFrom.value = parseTime(props.from);
localTo.value = parseTime(props.to);
validateTimeRange();
</script>

<style scoped>
.time-selector {
    flex: 1;
}

.gap-2 {
    gap: 8px;
}
.error {
    background: #f9cfc7;
}
</style>
