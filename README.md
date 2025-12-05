# ⚙️ TYPING-TRAINER Starter Kit

> **Статус:** 🚧 Базовая сборка (React + TypeScript + Webpack)  
> **Последнее обновление:** Ноябрь 2025

Это **готовая заготовка** для будущего тренажёра слепой печати. Включает настроенную сборку с поддержкой современных инструментов разработки. Пока нет функционала — только конфигурация и структура проекта.

---

## 🛠️ Технологии и настройки

✅ **Основа:**

- React 18 (с автоматическим рантаймом)
- TypeScript 5 (строгая типизация)
- Webpack 5 (кодсплиттинг, кэширование хэшей)
- React Router v6 (маршрутизация)

🎨 **Стили и ассеты:**

- styled-components (CSS-in-JS)
- Поддержка SVG как React-компонентов (`@svgr/webpack`)
- SCSS/SASS
- Обработка шрифтов и изображений

🔧 **Dev-инструменты:**

- Hot Module Replacement (HMR)
- Source Maps для отладки
- ESLint + Prettier + Stylelint (единый кодстайл)
- Babel (транспиляция для старых браузеров)
- Алиасы: `@` → `src/`

📦 **Сборка:**

- `npm run build` → продакшен-билд в папку `dist/`
- Оптимизация: code splitting, минификация, кэширование

---

## 🚀 Как начать разработку

1. **Установи зависимости:**

   ```bash
   npm install
   ```

2. **Запусти dev-сервер:**
   ```bash
   npm run dev
   ```

3. **Собери продакшен-версию:**
   ```bash
   npm run build
   ```

---

## Структура проекта

```bash
TYPING-TRAINER/
├── dist/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── index.tsx
│   ├── assets/
│   ├── components/
│   │   ├── app/
│   │   │   ├── app.tsx
│   │   │   └── styled.ts
│   │   ├── blocks/
│   │   ├── layout/
│   │   ├── pages/
│   │   ├── styled/
│   │   └── ui/
│   ├── themes/
│   ├── consts.ts
│   └── mocks/
├── webpack.config.js
├── tsconfig.json
├── .gitignore
└── package.json
```
