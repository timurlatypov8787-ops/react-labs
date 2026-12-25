# Fintrack — сервис учёта личных финансов (Вариант 2)

Fintrack — одностраничное приложение для учёта личных доходов и расходов. Пользователь может добавлять, просматривать, редактировать и удалять финансовые операции. Главная страница показывает баланс и историю операций с поиском и фильтрами. Раздел аналитики рассчитывает суммы и доли категорий. Данные сохраняются в `localStorage` браузера.

## Технологический стек

- React 19, React DOM 19
- Vite 6
- JavaScript ES2023+, JSX
- React Router DOM 7
- CSS Modules, CSS Grid, Flexbox
- Oxlint
- Fetch API не требуется: используется асинхронный mock-API с `AbortSignal`

## Маршруты

- `/` — дашборд, баланс, доходы, расходы, поиск и комбинированные фильтры.
- `/transaction/:id` — детальная информация об операции, редактирование и удаление.
- `/add` — добавление операции; `?edit=<id>` включает режим редактирования.
- `/analytics` — суммы и процентные доли доходов и расходов по категориям.
- `*` — страница 404.

## Структура проекта

- `src/pages/` — страницы приложения.
- `src/components/` — переиспользуемые компоненты интерфейса и CSS Modules.
- `src/context/` — глобальное состояние, CRUD и синхронизация с localStorage.
- `src/hooks/` — пользовательские хуки, включая `useDebounce`.
- `src/utils/` — валидация, расчёты и форматирование.
- `src/api/` — асинхронный mock-API с поддержкой AbortSignal.
- `src/styles/` — глобальные CSS-переменные и базовые стили.

## Запуск

Требуется установленный Node.js (рекомендуется актуальная LTS-версия).

```bash
npm install
npm run dev
```

Проверка проекта:

```bash
npm run lint
npm run build
```

## Источник данных и сброс

Используется асинхронный mock-API для имитации загрузки и поиска, а пользовательские изменения хранятся в `localStorage` под ключом `finance-tracker-transactions`.

Чтобы сбросить данные, откройте DevTools браузера → Application → Local Storage и удалите ключ `finance-tracker-transactions`, затем обновите страницу.

## Git-история

Рекомендуется фиксировать этапы разработки отдельными коммитами:

1. `init: create Vite React project and routing`
2. `feat: add finance context and localStorage CRUD`
3. `feat: implement dashboard, filters and analytics`
4. `feat: add transaction form, validation and details`
5. `docs: add project documentation`
