import { readdirSync, existsSync } from 'fs'
import { resolve } from 'path'
import { execSync } from 'child_process'

const appsDir = resolve(process.cwd(), 'apps')

const apps = readdirSync(appsDir, { withFileTypes: true })
  .filter(dirent => dirent.isDirectory())
  .map(dirent => dirent.name)

console.log(`Найдено приложений: ${apps.join(', ')}`)

apps.forEach(app => {
  const packageJson = resolve(appsDir, app, 'package.json')
  
  if (existsSync(packageJson)) {
    console.log(`Сборка ${app}...`)
    try {
      execSync(`npm run build -w ${app}`, { 
        cwd: process.cwd(),
        stdio: 'inherit'
      })
      console.log(`${app} собран`)
    } catch (error) {
      console.error(`Ошибка сборки ${app}`)
    }
  }
})

console.log('Готово!')