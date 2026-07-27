import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { VuetifyDateAdapter } from 'vuetify/date/adapters/vuetify'
import { ru, en } from 'vuetify/locale';

const vuetify = createVuetify({
    components,
    directives,
    icons: {
        defaultSet: 'mdi'
    },
    theme: {
        defaultTheme: 'light'
    },
    locale: {
        locale: 'ru',
        fallback: 'en',
        messages: { ru, en },
    },
    date: {
        adapter: VuetifyDateAdapter,
        formats: {
            mmyy: { month: '2-digit', year: 'numeric' },
            ddmmyy: { day: '2-digit', month: '2-digit', year: 'numeric' },
        },
        locale: {
            ru: 'ru-RU',
        },
    },
})

export default vuetify