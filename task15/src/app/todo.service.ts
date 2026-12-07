import { Injectable } from '@angular/core';
import { TODO_FILTERS, Todo, TodoFilterId, TodoStats, isTodo } from './todo.model';

const STORAGE_KEY = 'todo-angular:todos';

function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

@Injectable({ providedIn: 'root' })
export class TodoService {
  private todos: Todo[] = this.load();

  get stats(): TodoStats {
    const completed = this.todos.filter((todo) => todo.completed).length;
    return { total: this.todos.length, active: this.todos.length - completed, completed };
  }

  getVisible(filterId: TodoFilterId, search: string): Todo[] {
    const filter = TODO_FILTERS.find((item) => item.id === filterId) ?? TODO_FILTERS[0];
    const query = search.trim().toLowerCase();
    return this.todos.filter((todo) => filter.matches(todo) && todo.title.toLowerCase().includes(query));
  }

  add(title: string, completed: boolean): void {
    const todo: Todo = { id: createId(), title: title.trim(), completed, createdAt: Date.now() };
    this.update([todo, ...this.todos]);
  }

  toggle(id: string): void {
    this.update(this.todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
  }

  rename(id: string, title: string): void {
    this.update(this.todos.map((todo) => (todo.id === id ? { ...todo, title: title.trim() } : todo)));
  }

  remove(id: string): void {
    this.update(this.todos.filter((todo) => todo.id !== id));
  }

  private update(todos: Todo[]): void {
    this.todos = todos;
    this.save();
  }

  private load(): Todo[] {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      return Array.isArray(parsed) ? parsed.filter(isTodo) : [];
    } catch {
      return [];
    }
  }

  private save(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.todos));
    } catch (error) {
      console.error('Не удалось сохранить задачи в localStorage', error);
    }
  }
}
