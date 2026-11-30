import { useCallback, useEffect, useMemo, useState } from 'react'
import TodoForm from './components/TodoForm.jsx'
import Filters from './components/Filters.jsx'
import SortSelect from './components/SortSelect.jsx'
import Stats from './components/Stats.jsx'
import TodoList from './components/TodoList.jsx'
import SampleImport from './components/SampleImport.jsx'
import { addTodo, addTodos, countStats, createTodo, removeTodo, renameTodo, toggleTodo } from './model/todo.js'
import { DEFAULT_FILTER_ID, FILTERS, filterTodos } from './model/filters.js'
import { DEFAULT_SORT_ID, SORTS, sortTodos } from './model/sorts.js'
import { loadTodos, saveTodos } from './services/todoStorage.js'
import { fetchSampleTodos } from './services/sampleTodosApi.js'

const SAMPLE_LIMIT = 10

export default function App() {
  const [todos, setTodos] = useState(loadTodos)
  const [filterId, setFilterId] = useState(DEFAULT_FILTER_ID)
  const [sortId, setSortId] = useState(DEFAULT_SORT_ID)
  const [search, setSearch] = useState('')

  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  const visibleTodos = useMemo(
    () => sortTodos(filterTodos(todos, filterId, search), sortId),
    [todos, filterId, search, sortId],
  )
  const stats = useMemo(() => countStats(todos), [todos])
  const emptyText = todos.length === 0 ? 'Список пуст. Добавьте первую задачу.' : 'Нет задач, подходящих под фильтр.'

  const handleAdd = useCallback((title, completed) => {
    setTodos((prev) => addTodo(prev, createTodo(title, completed)))
  }, [])

  const handleToggle = useCallback((id) => {
    setTodos((prev) => toggleTodo(prev, id))
  }, [])

  const handleDelete = useCallback((id) => {
    setTodos((prev) => removeTodo(prev, id))
  }, [])

  const handleRename = useCallback((id, title) => {
    setTodos((prev) => renameTodo(prev, id, title))
  }, [])

  const handleImport = useCallback(async () => {
    const samples = await fetchSampleTodos(SAMPLE_LIMIT)
    setTodos((prev) => addTodos(prev, samples))
    return samples.length
  }, [])

  return (
    <main className="app">
      <header className="app__header">
        <h1 className="app__title">Задачи</h1>
        <Stats total={stats.total} active={stats.active} completed={stats.completed} />
      </header>
      <TodoForm onAdd={handleAdd} />
      <section className="toolbar" aria-label="Фильтры и сортировка">
        <Filters
          filters={FILTERS}
          activeFilterId={filterId}
          onFilterChange={setFilterId}
          search={search}
          onSearchChange={setSearch}
        />
        <SortSelect sorts={SORTS} activeSortId={sortId} onSortChange={setSortId} />
      </section>
      <TodoList
        todos={visibleTodos}
        emptyText={emptyText}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onRename={handleRename}
      />
      <SampleImport onImport={handleImport} />
    </main>
  )
}
