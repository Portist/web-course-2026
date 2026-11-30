# Zen-Money — сервер (Express + SQLite)

REST API для учёта доходов и расходов. Данные хранятся в SQLite через `better-sqlite3`.

## Установка и запуск

Нужен Node.js 22 или новее (этого требует `better-sqlite3`).

```bash
npm install
npm start
```

Сервер запускается на http://localhost:3001. Для разработки есть `npm run dev` — сервер перезапускается при изменении файлов.

## База данных

Файл `database.sqlite` создаётся автоматически при первом запуске рядом с `server.js`. Таблицы `categories` и `transactions` создаются через `CREATE TABLE IF NOT EXISTS`. Если таблица категорий пуста, в неё добавляются стартовые категории «Еда», «Транспорт» (расходы) и «Зарплата» (доход). Файл базы не коммитится, он указан в `.gitignore`. Чтобы начать с чистой базы, достаточно остановить сервер и удалить `database.sqlite`.

## Маршруты

| Метод | Маршрут | Что делает | Ответы |
|---|---|---|---|
| GET | `/categories` | все категории | 200 |
| POST | `/categories` | создать категорию (`name`, `type`) | 201, 400 |
| GET | `/transactions` | операции, фильтры `?category_id=`, `?type=`, `?from=&to=` в SQL (`WHERE`) | 200, 400 |
| POST | `/transactions` | создать операцию (`amount`, `category_id`, `date`, `comment`) | 201, 400 |
| PUT | `/transactions/:id` | обновить операцию | 200, 400, 404 |
| DELETE | `/transactions/:id` | удалить операцию | 204, 400, 404 |

Любая ошибка возвращается в виде `{ "error": "описание" }`. Непредвиденная ошибка — статус 500.

## Структура

```
server.js                     точка входа: открывает базу, собирает приложение, слушает порт 3001
src/app.js                    express-приложение: cors, express.json, маршруты, обработка 404 и ошибок
src/db/database.js            подключение к SQLite, создание таблиц, стартовые категории
src/models/                   модели: SQL-запросы к таблицам categories и transactions
src/routes/                   маршруты: приём HTTP-запросов и выбор статуса ответа
src/validation/validators.js  серверная валидация тела запроса, параметров фильтра и id
src/http/responses.js         единый формат ответов с ошибкой
requests.http                 готовые запросы для HTTP Client в IntelliJ IDEA
```

## Проверка без фронтенда

Все запросы есть в `requests.http`: в IntelliJ IDEA откройте файл и нажмите зелёную стрелку рядом с запросом. Ниже лог проверки через `curl` на чистой базе. Суммы указаны в белорусских рублях.

### Успешные запросы (GET, POST, PUT, DELETE)

```
$ curl http://localhost:3001/categories
[{"id":1,"name":"Еда","type":"expense"},{"id":2,"name":"Транспорт","type":"expense"},{"id":3,"name":"Зарплата","type":"income"}]
HTTP 200

$ curl -X POST http://localhost:3001/categories -H "Content-Type: application/json" -d '{"name":"Кафе","type":"expense"}'
{"id":4,"name":"Кафе","type":"expense"}
HTTP 201

$ curl -X POST http://localhost:3001/transactions -H "Content-Type: application/json" -d '{"amount":2450,"category_id":3,"date":"2026-11-05","comment":"Зарплата за ноябрь"}'
{"id":1,"amount":2450,"category_id":3,"date":"2026-11-05","comment":"Зарплата за ноябрь","category_name":"Зарплата","type":"income"}
HTTP 201

$ curl -X POST http://localhost:3001/transactions -H "Content-Type: application/json" -d '{"amount":86.45,"category_id":1,"date":"2026-11-20","comment":"Продукты"}'
{"id":2,"amount":86.45,"category_id":1,"date":"2026-11-20","comment":"Продукты","category_name":"Еда","type":"expense"}
HTTP 201

$ curl "http://localhost:3001/transactions?type=expense&from=2026-11-01&to=2026-11-30"
[{"id":2,"amount":86.45,"category_id":1,"date":"2026-11-20","comment":"Продукты","category_name":"Еда","type":"expense"}]
HTTP 200

$ curl -X PUT http://localhost:3001/transactions/2 -H "Content-Type: application/json" -d '{"amount":112.3,"category_id":1,"date":"2026-11-21","comment":"Продукты на неделю"}'
{"id":2,"amount":112.3,"category_id":1,"date":"2026-11-21","comment":"Продукты на неделю","category_name":"Еда","type":"expense"}
HTTP 200

$ curl -X DELETE http://localhost:3001/transactions/2

HTTP 204
```

### Ошибки валидации и несуществующий id

```
$ curl -X POST http://localhost:3001/transactions -H "Content-Type: application/json" -d '{"amount":-15,"category_id":1,"date":"2026-11-20"}'
{"error":"Поле amount должно быть числом больше 0"}
HTTP 400

$ curl -X POST http://localhost:3001/transactions -H "Content-Type: application/json" -d '{"amount":25,"category_id":999,"date":"2026-11-20"}'
{"error":"Категория с id 999 не существует"}
HTTP 400

$ curl -X DELETE http://localhost:3001/transactions/999
{"error":"Операция с id 999 не найдена"}
HTTP 404

$ curl "http://localhost:3001/transactions?type=abc"
{"error":"Параметр type должен быть \"income\" или \"expense\""}
HTTP 400
```
