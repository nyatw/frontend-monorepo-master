import { createApp } from 'vue'
import { registerPlugins } from '@core'
import router from '@/router'
import App from './App.vue'

const app = createApp(App)
registerPlugins(app, router)
app.mount('#app')