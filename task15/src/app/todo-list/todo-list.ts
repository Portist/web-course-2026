import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TODO_FILTERS, Todo, TodoFilterId, TodoStats, validateTitle } from '../todo.model';
import { TodoItem, TodoRename } from '../todo-item/todo-item';
import { TodoService } from '../todo.service';

@Component({
  selector: 'app-todo-list',
  imports: [FormsModule, NgFor, NgIf, TodoItem],
  templateUrl: './todo-list.html',
})
export class TodoList {
  readonly filters = TODO_FILTERS;
  newTitle = '';
  newCompleted = false;
  filterId: TodoFilterId = 'all';
  search = '';
  error = '';

  constructor(private readonly todoService: TodoService) {}

  get visibleTodos(): Todo[] {
    return this.todoService.getVisible(this.filterId, this.search);
  }

  get stats(): TodoStats {
    return this.todoService.stats;
  }

  get emptyText(): string {
    return this.stats.total === 0 ? 'Список пуст. Добавьте первую задачу.' : 'Нет задач, подходящих под фильтр.';
  }

  add(): void {
    const error = validateTitle(this.newTitle);
    if (error) {
      this.error = error;
      return;
    }
    this.todoService.add(this.newTitle, this.newCompleted);
    this.newTitle = '';
    this.newCompleted = false;
    this.error = '';
  }

  toggle(id: string): void {
    this.todoService.toggle(id);
  }

  rename({ id, title }: TodoRename): void {
    this.todoService.rename(id, title);
  }

  remove(id: string): void {
    this.todoService.remove(id);
  }

  setFilter(filterId: TodoFilterId): void {
    this.filterId = filterId;
  }

  trackById(index: number, todo: Todo): string {
    return todo.id;
  }
}
