import vuetify from './vuetify'
import { createPinia } from 'pinia'

const pinia = createPinia()

export function registerPlugins(app, router) {
    app.use(pinia)
    app.use(vuetify)
    app.use(router)
}