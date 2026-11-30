import { createTodo } from '../model/todo.js'

const SAMPLE_TODOS_URL = 'https://jsonplaceholder.typicode.com/todos'

export async function fetchSampleTodos(limit) {
  const response = await fetch(`${SAMPLE_TODOS_URL}?_limit=${limit}`)
  if (!response.ok) {
    throw new Error(`Сервер вернул статус ${response.status}`)
  }
  const items = await response.json()
  const now = Date.now()
  return items.map((item, index) => createTodo(item.title, item.completed, now - index))
}
