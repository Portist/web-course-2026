import { Injectable } from '@angular/core';
import { TODO_FILTERS, Todo, TodoFilterId, TodoStats } from './todo.model';

function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

@Injectable({ providedIn: 'root' })
export class TodoService {
  private todos: Todo[] = [];

  get stats(): TodoStats {
    const completed = this.todos.filter((todo) => todo.completed).length;
    return { total: this.todos.length, active: this.todos.length - completed, completed };
  }

  getVisible(filterId: TodoFilterId): Todo[] {
    const filter = TODO_FILTERS.find((item) => item.id === filterId) ?? TODO_FILTERS[0];
    return this.todos.filter(filter.matches);
  }

  add(title: string, completed: boolean): void {
    const todo: Todo = { id: createId(), title: title.trim(), completed, createdAt: Date.now() };
    this.todos = [todo, ...this.todos];
  }

  toggle(id: string): void {
    this.todos = this.todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  }

  remove(id: string): void {
    this.todos = this.todos.filter((todo) => todo.id !== id);
  }
}
