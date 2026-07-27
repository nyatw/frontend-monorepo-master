import { createApp } from 'vue'
import { registerPlugins } from '@core'
import App from './App.vue'

const app = createApp(App)
registerPlugins(app)
app.mount('#app')