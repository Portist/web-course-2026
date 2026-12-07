import { DatePipe, NgIf } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo, validateTitle } from '../todo.model';

export interface TodoRename {
  id: string;
  title: string;
}

@Component({
  selector: 'app-todo-item',
  imports: [DatePipe, FormsModule, NgIf],
  templateUrl: './todo-item.html',
})
export class TodoItem {
  readonly todo = input.required<Todo>();
  readonly toggled = output<string>();
  readonly removed = output<string>();
  readonly renamed = output<TodoRename>();

  isEditing = false;
  draft = '';
  error = '';

  startEditing(): void {
    this.draft = this.todo().title;
    this.error = '';
    this.isEditing = true;
  }

  save(): void {
    const error = validateTitle(this.draft);
    if (error) {
      this.error = error;
      return;
    }
    if (this.draft.trim() !== this.todo().title) {
      this.renamed.emit({ id: this.todo().id, title: this.draft });
    }
    this.isEditing = false;
  }

  cancel(): void {
    this.isEditing = false;
  }
}
