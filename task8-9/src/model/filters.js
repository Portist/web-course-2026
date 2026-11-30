import { isToday } from '../utils/date.js'

export const FILTERS = [
  { id: 'all', label: 'Все', matches: () => true },
  { id: 'active', label: 'Активные', matches: (todo) => !todo.completed },
  { id: 'completed', label: 'Выполненные', matches: (todo) => todo.completed },
  { id: 'today', label: 'За сегодня', matches: (todo) => isToday(todo.createdAt) },
]

export const DEFAULT_FILTER_ID = FILTERS[0].id

function findFilter(filterId) {
  return FILTERS.find((filter) => filter.id === filterId) ?? FILTERS[0]
}

export function filterTodos(todos, filterId, search) {
  const { matches } = findFilter(filterId)
  const query = search.trim().toLowerCase()
  return todos.filter((todo) => matches(todo) && todo.title.toLowerCase().includes(query))
}
