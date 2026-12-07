# Лабораторная работа №15. Todo-list на Angular

Todo-list из лабораторной №3 переписан на Angular 22: компонент `TodoList` со свойствами и методами, двустороннее связывание `[(ngModel)]` для полей формы, `*ngFor` для списка задач и кнопок фильтров, `*ngIf` для сообщений об ошибке и пустом списке. Данные хранит и обрабатывает сервис `TodoService` (`@Injectable`), который внедряется в компонент через конструктор (Dependency Injection).

## Запуск

```bash
npm install
npm start
```

Приложение откроется на http://localhost:4200. Production-сборка: `npm run build` (результат в `dist/todo-angular/browser`).
