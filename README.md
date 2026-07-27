# Монорепозиторий (Vite + Vue 3)

## 📁 Проект

Проект использует архитектуру **npm workspaces**. Это полноценная миграция с **Vue 2** на современный стек технологий: **Vite + Vue 3** без TypeScript.

### Корневая структура:
```
├── apps/          # Список приложений
│   ├── schedule/  # Графики
│   └── app1/      # Тестовое приложение
├── packages/      # Библиотеки общего пользования
├── scripts/       # Скрипты для автоматизации
├── .gitignore
├── package.json
├── package-lock.json
└── vite.base.config.js
```

<hr style="border: none; height: 2px; background: #e1e4e8; margin: 30px 0;">


## 📦 Пакет `packages/`
Папка `packages/` содержит общие модули, разбитые по независимым пакетам. Каждый пакет автоматически получает алиас `@имя_пакета` для импорта в приложениях.

### Структура
```
packages/
├── core/              # Ядро: API, плагины, общие composables
│   └── src/
│       ├── index.js           # Точка входа (@core)
│       ├── api.js             # HTTP-клиент (axios)
│       ├── composables/       # Общие composables
│       │   ├── useDate.js
│       │   └── useGenerated.js
│       └── plugins/
│           ├── index.js       # registerPlugins(app, router)
│           └── vuetify.js     # Конфигурация Vuetify
│
├── notification/      # Уведомления: стор + компонент
│   └── src/
│       ├── index.js           # Точка входа (@notification)
│       ├── stores/
│       │   └── notificationStore.js
│       └── components/
│           └── Notification.vue
│
└── progress/          # Прогресс-бар: стор + компонент
    └── src/
        ├── index.js           # Точка входа (@progress)
        ├── stores/
        │   └── progressStore.js
        └── components/
            └── Progress.vue
```

### 💡 Импорт в приложениях:

```js
// Ядро
import { api, registerPlugins, useGenerated, useCustomDate } from '@core'

// Уведомления
import { Notification, useNotificationStore } from '@notification'

// Прогресс-бар
import { Progress, useProgressStore } from '@progress'
```

<hr style="border: none; height: 2px; background: #e1e4e8; margin: 30px 0;">

## 🚀 Запуск приложения
Установка зависимостей (один раз)
```bash
npm install
```
Запуск всех приложений одновременно
```bash
npm run dev
```

Запуск конкретного приложения
```bash
npm run dev -w app1
```
Где `app1` — имя приложения из его `package.json`.

<hr style="border: none; height: 2px; background: #e1e4e8; margin: 30px 0;">

## Добавление нового приложения
Создайте папку `apps/имя/`

Добавьте `package.json:`

```json
{
  "name": "имя",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  }
}
```
Добавьте `vite.config.mjs`:

```js
import { createConfig } from '../../vite.base.config.js'

export default createConfig('имя', 3003)
```
Приложение готово к запуску.

<hr style="border: none; height: 2px; background: #e1e4e8; margin: 30px 0;">

## 🔧 Добавление нового пакета в `packages/`

Создайте папку `packages/имя/src/`

Добавьте `index.js` с экспортами
```js
// packages/имя/src/index.js
export { useMyStore } from './stores/myStore'
export { default as MyComponent } from './components/MyComponent.vue'
```
Алиас `@имя` появится автоматически — конфиги править не нужно

```js
// Импорт в приложении
import { useMyStore, MyComponent } from '@имя'
```
<hr style="border: none; height: 2px; background: #e1e4e8; margin: 30px 0;">

## 🛠 Сборка
### Сборка всех приложений
```bash
npm run build
```
Скрипт `scripts/build-all.js` автоматически находит все приложения в папке `apps/` и собирает каждое.

### Результат сборки:
```
dist/
├── schedule/
│   ├── index.html
│   ├── assets/
│   │   ├── index.css
│   │   └── index.js
│   └── ...
└── app1/
    ├── index.html
    └── ...
```
### Сборка конкретного приложения
```bash
npm run build -w app1
```

Где `app1` — имя приложения из его `package.json.`
