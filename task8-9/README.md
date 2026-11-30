# Лабораторная работа №8–9. Todo-list на React

Часть 1 (занятие 8): компоненты, props, состояние.

## Запуск

```bash
npm install
npm run dev
```

Приложение откроется по адресу http://localhost:5173.

## Структура

```
src/
  main.jsx            точка входа
  App.jsx             контроллер: состояние задач и обработчики
  model/              модель: чистые функции работы с задачами и фильтры
  components/         представление: TodoForm, Filters, Stats, TodoList, TodoItem
  utils/date.js       работа с датами
```

## Как добавить новый фильтр

Добавить один объект в массив `FILTERS` в `src/model/filters.js`:

```js
{ id: 'long', label: 'Длинные', matches: (todo) => todo.title.length > 30 }
```
