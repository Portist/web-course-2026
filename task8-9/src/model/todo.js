function createId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

export function isValidTitle(title) {
  return title.trim().length > 0
}

export function createTodo(title, completed = false, createdAt = Date.now()) {
  return {
    id: createId(),
    title: title.trim(),
    completed,
    createdAt,
  }
}

export function isTodo(value) {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    typeof value.completed === 'boolean' &&
    typeof value.createdAt === 'number'
  )
}

export function addTodo(todos, todo) {
  return [todo, ...todos]
}

export function addTodos(todos, newTodos) {
  return [...newTodos, ...todos]
}

export function toggleTodo(todos, id) {
  return todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
}

export function renameTodo(todos, id, title) {
  return todos.map((todo) => (todo.id === id ? { ...todo, title: title.trim() } : todo))
}

export function removeTodo(todos, id) {
  return todos.filter((todo) => todo.id !== id)
}

export function countStats(todos) {
  const completed = todos.filter((todo) => todo.completed).length
  return {
    total: todos.length,
    active: todos.length - completed,
    completed,
  }
}
