<template>
    <v-app-bar density="compact" color="primary">
        <template v-slot:prepend>
            
        </template>

        <CalendarPicker /> 

        <template v-slot:append>
            <v-tabs color="red">
                <v-btn rounded="0" height="100%" to="/month">Месяц</v-btn>
                <v-btn rounded="0" height="100%" to="/day">День</v-btn>
                <v-btn rounded="0" height="100%" to="/personal">Персональный</v-btn>
                <v-btn rounded="0" height="100%" to="/rotation">Ротации</v-btn>
            </v-tabs>
        </template>
    </v-app-bar>
</template>

<script setup>
import CalendarPicker from "./elements/CalendarPicker.vue";

</script>