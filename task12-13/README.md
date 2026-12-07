# Лабораторная работа №12–13. Zen-Money на Next.js

Zen-Money (учёт доходов и расходов в BYN) перенесён на Next.js (App Router, JavaScript). Бэкенд из лабораторной №10–11 (Express + SQLite) теперь живёт внутри того же проекта в виде Route Handlers в `app/api/`.

Часть 1 (занятие 12): каркас, страницы `/` и `/add`, навигация через `next/link`, 6 API-сценариев в `app/api/`.

## Запуск

Нужен Node.js 22 или новее.

```bash
npm install
npm run dev
```

Приложение и API открываются на http://localhost:3000. Production-сборка: `npm run build`, затем `npm start`.

## База данных

Файл `data/database.sqlite` создаётся автоматически при первом обращении к API. Таблицы `categories` и `transactions` повторяют структуру из лабораторной №10–11, при пустой базе добавляются стартовые категории «Еда», «Транспорт» и «Зарплата». Подключение открывается один раз в `lib/db.js` и переиспользуется всеми Route Handlers. Папка `data/` не коммитится.

## Страницы

| Роут | Файл | Что показывает |
|---|---|---|
| `/` | `app/page.js` | сводка «Доходы / Расходы / Баланс», фильтры, список операций с редактированием и удалением |
| `/add` | `app/add/page.js` | форма новой операции и создание своей категории |

## API (Route Handlers)

| Метод | Роут | Файл | Ответы |
|---|---|---|---|
| GET | `/api/categories` | `app/api/categories/route.js` | 200 |
| POST | `/api/categories` | `app/api/categories/route.js` | 201, 400 |
| GET | `/api/transactions?type=&category_id=&from=&to=` | `app/api/transactions/route.js` | 200, 400 |
| POST | `/api/transactions` | `app/api/transactions/route.js` | 201, 400 |
| PUT | `/api/transactions/:id` | `app/api/transactions/[id]/route.js` | 200, 400, 404 |
| DELETE | `/api/transactions/:id` | `app/api/transactions/[id]/route.js` | 204, 400, 404 |

Фильтры читаются из `searchParams` и превращаются в SQL-условие `WHERE`. Ошибки возвращаются как `{ "error": "..." }`.

## Структура

```
app/                     страницы и Route Handlers (файловый роутинг)
components/              React-компоненты интерфейса
lib/db.js                единственное подключение к SQLite
lib/server/              модели (SQL), серверная валидация, ответы с ошибками
lib/client/              запросы к /api, сводка и валидация форм, настройки в localStorage
```
