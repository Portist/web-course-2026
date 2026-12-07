export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
}

export interface TodoStats {
  total: number;
  active: number;
  completed: number;
}

export type TodoFilterId = 'all' | 'active' | 'completed';

export interface TodoFilter {
  id: TodoFilterId;
  label: string;
  matches: (todo: Todo) => boolean;
}

export const TODO_FILTERS: readonly TodoFilter[] = [
  { id: 'all', label: 'Все', matches: () => true },
  { id: 'active', label: 'Активные', matches: (todo) => !todo.completed },
  { id: 'completed', label: 'Завершённые', matches: (todo) => todo.completed },
];

export const MAX_TITLE_LENGTH = 120;

export function validateTitle(title: string): string | null {
  const cleanTitle = title.trim();
  if (!cleanTitle) {
    return 'Введите текст задачи';
  }
  if (cleanTitle.length > MAX_TITLE_LENGTH) {
    return `Текст задачи должен быть не длиннее ${MAX_TITLE_LENGTH} символов`;
  }
  return null;
}

export function isTodo(value: unknown): value is Todo {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const todo = value as Record<string, unknown>;
  return (
    typeof todo['id'] === 'string' &&
    typeof todo['title'] === 'string' &&
    typeof todo['completed'] === 'boolean' &&
    typeof todo['createdAt'] === 'number'
  );
}
