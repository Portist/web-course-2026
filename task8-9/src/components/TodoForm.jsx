import { memo, useId, useState } from 'react'
import { isValidTitle } from '../model/todo.js'

function TodoForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [isCompleted, setIsCompleted] = useState(false)
  const titleId = useId()
  const statusId = useId()

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!isValidTitle(title)) {
      return
    }
    onAdd(title, isCompleted)
    setTitle('')
    setIsCompleted(false)
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor={titleId}>
        Текст задачи
      </label>
      <input
        id={titleId}
        className="field todo-form__title"
        type="text"
        placeholder="Что нужно сделать?"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <label className="visually-hidden" htmlFor={statusId}>
        Статус новой задачи
      </label>
      <select
        id={statusId}
        className="field todo-form__status"
        value={isCompleted ? 'completed' : 'active'}
        onChange={(event) => setIsCompleted(event.target.value === 'completed')}
      >
        <option value="active">Невыполненная</option>
        <option value="completed">Выполненная</option>
      </select>
      <button className="button button--primary" type="submit" disabled={!isValidTitle(title)}>
        Добавить
      </button>
    </form>
  )
}

export default memo(TodoForm)
