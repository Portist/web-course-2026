function compareByTitle(first, second) {
  return first.title.localeCompare(second.title, ['ru', 'en'], { sensitivity: 'base' })
}

function compareByDate(first, second) {
  return first.createdAt - second.createdAt
}

export const SORTS = [
  { id: 'newest', label: 'Сначала новые', compare: (first, second) => compareByDate(second, first) },
  { id: 'oldest', label: 'Сначала старые', compare: compareByDate },
  { id: 'title-asc', label: 'По алфавиту: А → Я', compare: compareByTitle },
  { id: 'title-desc', label: 'По алфавиту: Я → А', compare: (first, second) => compareByTitle(second, first) },
]

export const DEFAULT_SORT_ID = SORTS[0].id

function findSort(sortId) {
  return SORTS.find((sort) => sort.id === sortId) ?? SORTS[0]
}

export function sortTodos(todos, sortId) {
  const { compare } = findSort(sortId)
  return [...todos].sort(compare)
}
