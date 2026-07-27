import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import { fileURLToPath } from 'url'
import { readdirSync, existsSync } from 'fs'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const packagesDir = path.resolve(__dirname, 'packages')

const packages = readdirSync(packagesDir, { withFileTypes: true })
  .filter(dirent => dirent.isDirectory())
  .filter(dirent => existsSync(path.join(packagesDir, dirent.name, 'src')))
  .reduce((aliases, dirent) => {
    aliases[`@${dirent.name}`] = path.join(packagesDir, dirent.name, 'src')
    return aliases
  }, {})

export function createConfig(appName, port, extraConfig = {}) {
  return defineConfig({
    plugins: [vue()],
    resolve: {
      alias: {
        ...packages,
        '@': path.resolve(__dirname, `apps/${appName}/src`),
        ...extraConfig?.resolve?.alias
      }
    },
    build: {
      outDir: path.resolve(__dirname, `dist/${appName}`),
      emptyOutDir: true,
      ...extraConfig?.build
    },
    server: {
      port,
      proxy: {
        '/api': {
          target: 'http://localhost:8080',
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/api/, '')
        },
        ...extraConfig?.server?.proxy
      },
      ...Object.fromEntries(
        Object.entries(extraConfig?.server || {}).filter(([key]) => key !== 'proxy')
      )
    }
  })
}