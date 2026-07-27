import { readdirSync, existsSync } from 'fs'
import { resolve } from 'path'
import { spawn } from 'child_process'

const appsDir = resolve(process.cwd(), 'apps')

const apps = readdirSync(appsDir, { withFileTypes: true })
  .filter(d => d.isDirectory())
  .filter(d => existsSync(resolve(appsDir, d.name, 'package.json')))
  .map(d => d.name)

apps.forEach(app => {
  const child = spawn('npm', ['run', 'dev', '-w', app], {
    cwd: process.cwd(),
    stdio: 'inherit',
    shell: true
  })
})