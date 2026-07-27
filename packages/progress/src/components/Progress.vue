<template>
    <v-overlay
        v-model="show"
        opacity="0.8"
        z-index="9999"
        class="align-center justify-center"
        persistent
        scroll-strategy="block"
        location-strategy="connected"
    >
        <div class="d-flex flex-column align-center">
            <template v-if="progress.percent < 100 || progress.isLoading">
                <div
                    class="loader-container"
                    :class="{ indeterminate: progress.isLoading }"
                >
                    <span v-if="progress.isLoading" class="loader"></span>
                    <span class="b1" :style="b1Style"></span>
                    <span class="b2" :style="b2Style"></span>
                    <span class="b3" :style="b3Style"></span>
                    <span class="b4" :style="b4Style"></span>
                </div>

                <div class="d-flex flex-column align-center text-white" v-if="progress.total">
                    <div class="text-body-2 mt-4">
                        Сохранение:
                        {{ progress.current }} / {{ progress.total }}
                    </div>
                    <div class="mt-1 text-caption">
                        {{ progress.total > 1 ? `${progress.percent}%` : "" }}
                    </div>
                </div>

            </template>

            <!-- <div v-else>
                    <v-icon
                        class="overlay-icon my-4"
                        size="120"
                        :color="typeNotification ? 'warning' : '#23D9B0'"
                    >
                        {{ typeNotification ? "mdi-alert-circle-outline" : "mdi-check" }}
                    </v-icon>
                    <div class="body-2 my-2 text-center" v-if="typeNotification">
                        Успешно: 
                        {{ progress.total - resultErrorLength }} из {{ progress.total }}
                    </div>
                    <v-btn @click="close" outlined small text block depressed :color="typeNotification ? 'warning' : '#fff'">
                        {{ typeNotification ? 'Закрыть' : 'Успешно'}}
                    </v-btn>
                </div> -->
        </div>
    </v-overlay>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { useProgressStore } from '@progress'

const progress = useProgressStore();

// state
const blinkPhase = ref(0);
const animationFrameId = ref(null);

// methods
const animateBlink = () => {
    blinkPhase.value += 0.05;
    if (blinkPhase.value > Math.PI * 2) {
        blinkPhase.value = 0;
    }
    animationFrameId.value = requestAnimationFrame(animateBlink);
};

// computed
const getBlinkOpacity = computed(() => 0.1 + 1 * Math.abs(Math.sin(blinkPhase.value)));

const show = computed(() => (progress.total && progress.total > progress.current) || progress.isLoading);

const b1Style = computed(() => {
    const p = progress.percent;
    let opacity = p < 25 ? getBlinkOpacity.value : 1;
    return { backgroundColor: `rgba(255, 255, 255, ${opacity})` };
});
const b2Style = computed(() => {
    const p = progress.percent;
    let opacity = p < 25 ? 0.1 : (p > 25 && p < 50 ? getBlinkOpacity.value : 1);
    return {
        backgroundColor: `rgba(48, 165, 254, ${opacity})`,
    };
});
const b3Style = computed(() => {
    const p = progress.percent;
    let opacity = p < 50 ? 0.1 : (p > 50 && p < 75 ? getBlinkOpacity.value : 1);
    return {
        backgroundColor: `rgba(105, 19, 19, ${opacity})`,
    };
});

const b4Style = computed(() => {
    const p = progress.percent;
    let opacity = p < 75 ? 0.1 : (p > 75 && p < 101 ? getBlinkOpacity.value : 1);
    return {
        backgroundColor: `rgba(47, 150, 234, ${opacity})`,
    };
});

onMounted(() => {
    animateBlink();
});

onBeforeUnmount(() => {
    if (animationFrameId.value) {
        cancelAnimationFrame(animationFrameId.value);
    }
});
</script>

<style scoped>
.loader-container {
    width: 70px;
    height: 70px;
    display: inline-block;
    position: relative;
    color: #fff;
}
.loader-container > span {
    box-sizing: border-box;
    width: 35px;
    height: 35px;
    position: absolute;
    transition: background-color 0.2s ease;
}

.b1 {
    left: 0;
    top: 0;
}
.b2 {
    right: 0;
    top: 0;
}
.b3 {
    right: 0;
    bottom: 0;
}
.b4 {
    left: 0;
    bottom: 0;
}

.indeterminate .loader {
    left: 0;
    animation: animloader 2s ease infinite;
    z-index: 2;
}
.indeterminate .b1 {
    background: rgb(255 255 255 / 0%);
    animation: animloaderB1 4s ease infinite;
}
.indeterminate .b2 {
    background: rgb(48 165 254 / 60%);
    animation: animloaderB2 4s ease infinite;
}
.indeterminate .b3 {
    background: rgb(105 19 19 / 60%);
    animation: animloaderB3 4s ease infinite;
}
.indeterminate .b4 {
    background: rgb(47 150 234 / 60%);
    animation: animloaderB4 4s ease infinite;
}

@keyframes animloader {
    0% {
        transform: translate(0, 0) rotateX(0) rotateY(0);
        background: #fff;
    }
    25% {
        transform: translate(100%, 0) rotateX(0) rotateY(180deg);
        background: #30a5fe;
    }
    50% {
        transform: translate(100%, 100%) rotateX(-180deg) rotateY(180deg);
        background: #691313;
    }
    75% {
        transform: translate(0, 100%) rotateX(-180deg) rotateY(360deg);
        background: #2f96ea;
    }
    100% {
        transform: translate(0, 0) rotateX(0) rotateY(360deg);
        background: #fff;
    }
}
@keyframes animloaderB1 {
    0% {
        background: rgb(255 255 255 / 0%);
    }
    12% {
        background: rgb(255 255 255 / 60%);
    }
    25% {
        background: rgb(255 255 255 / 60%);
    }
    37% {
        background: rgb(255 255 255 / 60%);
    }
    50% {
        background: rgb(255 255 255 / 60%);
    }
    62% {
        background: rgb(255 255 255 / 0%);
    }
    75% {
        background: rgb(255 255 255 / 0%);
    }
    87% {
        background: rgb(255 255 255 / 0%);
    }
    110% {
        background: rgb(255 255 255 / 60%);
    }
}
@keyframes animloaderB2 {
    0% {
        background: rgb(48 165 254 / 0%);
    }
    12% {
        background: rgb(48 165 254 / 0%);
    }
    25% {
        background: rgb(48 165 254 / 60%);
    }
    37% {
        background: rgb(48 165 254 / 60%);
    }
    50% {
        background: rgb(48 165 254 / 60%);
    }
    62% {
        background: rgb(48 165 254 / 60%);
    }
    75% {
        background: rgb(48 165 254 / 0%);
    }
    87% {
        background: rgb(48 165 254 / 0%);
    }
    100% {
        background: rgb(48 165 254 / 0%);
    }
}
@keyframes animloaderB3 {
    0% {
        background: rgb(105 19 19 / 0%);
    }
    12% {
        background: rgb(105 19 19 / 0%);
    }
    25% {
        background: rgb(105 19 19 / 0%);
    }
    37% {
        background: rgb(105 19 19 / 60%);
    }
    50% {
        background: rgb(105 19 19 / 60%);
    }
    62% {
        background: rgb(105 19 19 / 60%);
    }
    75% {
        background: rgb(105 19 19 / 60%);
    }
    87% {
        background: rgb(105 19 19 / 0%);
    }
    100% {
        background: rgb(105 19 19 / 0%);
    }
}
@keyframes animloaderB4 {
    0% {
        background: rgb(47 150 234 / 0%);
    }
    12% {
        background: rgb(47 150 234 / 0%);
    }
    25% {
        background: rgb(47 150 234 / 0%);
    }
    37% {
        background: rgb(47 150 234 / 0%);
    }
    50% {
        background: rgb(47 150 234 / 60%);
    }
    62% {
        background: rgb(47 150 234 / 60%);
    }
    75% {
        background: rgb(47 150 234 / 60%);
    }
    87% {
        background: rgb(47 150 234 / 60%);
    }
    100% {
        background: rgb(47 150 234 / 0%);
    }
}
</style>
