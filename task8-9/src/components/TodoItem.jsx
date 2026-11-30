import { memo, useState } from 'react'
import { isValidTitle } from '../model/todo.js'
import { formatDateTime } from '../utils/date.js'

function TodoItem({ todo, onToggle, onDelete, onRename }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState('')

  const startEditing = () => {
    setDraft(todo.title)
    setIsEditing(true)
  }

  const cancelEditing = () => {
    setIsEditing(false)
  }

  const handleSave = (event) => {
    event.preventDefault()
    if (!isValidTitle(draft)) {
      return
    }
    if (draft.trim() !== todo.title) {
      onRename(todo.id, draft)
    }
    setIsEditing(false)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      cancelEditing()
    }
  }

  return (
    <li className={todo.completed ? 'todo todo--done' : 'todo'}>
      <input
        className="todo__check"
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Отметить как невыполненную' : 'Отметить как выполненную'}
      />
      {isEditing ? (
        <form className="todo__edit" onSubmit={handleSave}>
          <input
            className="field todo__edit-input"
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Новый текст задачи"
            autoFocus
          />
          <button className="button button--primary" type="submit" disabled={!isValidTitle(draft)}>
            Сохранить
          </button>
          <button className="button" type="button" onClick={cancelEditing}>
            Отмена
          </button>
        </form>
      ) : (
        <>
          <div className="todo__body" onDoubleClick={startEditing}>
            <span className="todo__title">{todo.title}</span>
            <time className="todo__date" dateTime={new Date(todo.createdAt).toISOString()}>
              {formatDateTime(todo.createdAt)}
            </time>
          </div>
          <div className="todo__actions">
            <button className="button button--ghost" type="button" onClick={startEditing}>
              Изменить
            </button>
            <button className="button button--danger" type="button" onClick={() => onDelete(todo.id)}>
              Удалить
            </button>
          </div>
        </>
      )}
    </li>
  )
}

export default memo(TodoItem)
