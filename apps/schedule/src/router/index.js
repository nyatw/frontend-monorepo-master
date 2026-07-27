// Composables
import { createRouter, createWebHistory } from 'vue-router'
// Pages
import Month from '@/pages/Month.vue'
import Day from '@/pages/Day.vue'
import Personal from '@/pages/Personal.vue'

import { useDateConfigStore } from '@/stores/_params'
import { useNotificationStore } from '@notification'

const defaultTitle = "WFM."

const routes = [
  {
    path: '/',
    redirect: '/month'
  },
  {
    path: '/month',
    name: 'month',
    component: Month,
    meta: {
      title: `${defaultTitle} График на месяц`
    }
  },
  {
    path: '/day',
    name: 'day',
    component: Day,
    meta: {
      title: `${defaultTitle} График на день`
    }
  },
  {
    path: '/personal',
    name: 'personal',
    component: Personal,
    meta: {
      title: `${defaultTitle} Персональный график`
    }
  },
  {
    path: '/rotation',
    name: 'rotation',
    component: Personal,
    meta: {
      title: `${defaultTitle} `
    }
  },
  // FIXME: 
  {
    path: '/:pathMatch(.*)*',
    redirect: '/month'
  }
];

const router = createRouter({
  history: createWebHistory('/wfm/vueapp/'),
  routes,
})

router.beforeEach(async (to, from, next) => {
  if (to.meta.title) {
    document.title = to.meta.title
  }
  const dateConfig = useDateConfigStore()
  const notification = useNotificationStore()
  dateConfig.setConfig(to.name)
  notification.set({ info: `Загружен "${to.meta.title}"` })
  next()
})

// Workaround for https://github.com/vitejs/vite/issues/11804
router.onError((err, to) => {
  if (err?.message?.includes?.('Failed to fetch dynamically imported module')) {
    if (localStorage.getItem('vuetify:dynamic-reload')) {
      console.error('Dynamic import error, reloading page did not fix it', err)
    } else {
      console.log('Reloading page to fix dynamic import error')
      localStorage.setItem('vuetify:dynamic-reload', 'true')
      location.assign(to.fullPath)
    }
  } else {
    console.error(err)
  }
})

router.isReady().then(() => {
  localStorage.removeItem('vuetify:dynamic-reload')
})

export default router
