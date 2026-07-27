import { createConfig } from '../../vite.base.config.js'

export default createConfig('schedule', 3001, {
  // server: {
  //   proxy: {
  //     '/api/v2': {
  //       target: 'http://localhost:9090',
  //       changeOrigin: true
  //     }
  //   }
  // },
  // css: {
  //   preprocessorOptions: {
  //     scss: {
  //       additionalData: `@import "@/styles/index.scss";`
  //     }
  //   }
  // }
})