import { useState } from 'react'
import TodoForm from './components/TodoForm.jsx'
import Filters from './components/Filters.jsx'
import Stats from './components/Stats.jsx'
import TodoList from './components/TodoList.jsx'
import { addTodo, countStats, createTodo, removeTodo, renameTodo, toggleTodo } from './model/todo.js'
import { DEFAULT_FILTER_ID, FILTERS, filterTodos } from './model/filters.js'

export default function App() {
  const [todos, setTodos] = useState([])
  const [filterId, setFilterId] = useState(DEFAULT_FILTER_ID)
  const [search, setSearch] = useState('')

  const visibleTodos = filterTodos(todos, filterId, search)
  const stats = countStats(todos)
  const emptyText = todos.length === 0 ? 'Список пуст. Добавьте первую задачу.' : 'Нет задач, подходящих под фильтр.'

  const handleAdd = (title, completed) => {
    setTodos((prev) => addTodo(prev, createTodo(title, completed)))
  }

  const handleToggle = (id) => {
    setTodos((prev) => toggleTodo(prev, id))
  }

  const handleDelete = (id) => {
    setTodos((prev) => removeTodo(prev, id))
  }

  const handleRename = (id, title) => {
    setTodos((prev) => renameTodo(prev, id, title))
  }

  return (
    <main className="app">
      <header className="app__header">
        <h1 className="app__title">Задачи</h1>
        <Stats total={stats.total} active={stats.active} completed={stats.completed} />
      </header>
      <TodoForm onAdd={handleAdd} />
      <section className="toolbar" aria-label="Фильтры">
        <Filters
          filters={FILTERS}
          activeFilterId={filterId}
          onFilterChange={setFilterId}
          search={search}
          onSearchChange={setSearch}
        />
      </section>
      <TodoList
        todos={visibleTodos}
        emptyText={emptyText}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onRename={handleRename}
      />
    </main>
  )
}
