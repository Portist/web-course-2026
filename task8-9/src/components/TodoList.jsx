import { memo } from 'react'
import TodoItem from './TodoItem.jsx'

function TodoList({ todos, emptyText, onToggle, onDelete, onRename }) {
  if (todos.length === 0) {
    return <p className="todo-list__empty">{emptyText}</p>
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} onRename={onRename} />
      ))}
    </ul>
  )
}

export default memo(TodoList)
