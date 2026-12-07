# Лабораторная работа №8–9. Todo-list на React

Часть 1 (занятие 8): компоненты, props, состояние.
Часть 2 (занятие 9): сортировка, useEffect и localStorage, мемоизация, загрузка примеров с jsonplaceholder.

## Запуск

```bash
npm install
npm run dev
```

Приложение откроется по адресу http://localhost:5173.

## Структура

```
src/
  main.jsx                  точка входа
  App.jsx                   контроллер: состояние, обработчики, связь слоёв
  model/                    модель: чистые функции задач, фильтры, сортировки
  services/                 сервисы: localStorage и запрос к jsonplaceholder
  components/               представление: TodoForm, Filters, SortSelect, Stats, TodoList, TodoItem, SampleImport
  utils/date.js             работа с датами
```

## Как добавить фильтр или сортировку

Фильтр: добавить объект в массив `FILTERS` в `src/model/filters.js`.

```js
{ id: 'long', label: 'Длинные', matches: (todo) => todo.title.length > 30 }
```

Сортировка: добавить объект в массив `SORTS` в `src/model/sorts.js`.

```js
{ id: 'status', label: 'Сначала активные', compare: (first, second) => Number(first.completed) - Number(second.completed) }
```

## Тесты (лабораторная №14)

```bash
npm test
npm run test:coverage
```

Тесты написаны на Vitest и React Testing Library и лежат рядом с тестируемыми файлами (`*.test.js`, `*.test.jsx`): юнит-тесты логики в `src/model/`, тесты компонентов в `src/components/` и сценарии всего приложения в `src/App.test.jsx`. Подробности и покрытие — в `task14/README.md`.
