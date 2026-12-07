import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import TodoItem from './TodoItem.jsx'

const todo = { id: 'todo-1', title: 'Сдать лабораторную', completed: false, createdAt: Date.UTC(2026, 11, 4, 12) }

function renderItem(item = todo) {
  const handlers = { onToggle: vi.fn(), onDelete: vi.fn(), onRename: vi.fn() }
  render(
    <ul>
      <TodoItem todo={item} {...handlers} />
    </ul>,
  )
  return { ...handlers, user: userEvent.setup() }
}

describe('TodoItem', () => {
  it('показывает текст задачи и по клику на «Удалить» вызывает onDelete с её id', async () => {
    const { onDelete, user } = renderItem()

    expect(screen.getByText('Сдать лабораторную')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Удалить' }))

    expect(onDelete).toHaveBeenCalledTimes(1)
    expect(onDelete).toHaveBeenCalledWith('todo-1')
  })

  it('по клику на чекбокс вызывает onToggle с id задачи', async () => {
    const { onToggle, user } = renderItem()

    await user.click(screen.getByRole('checkbox', { name: 'Отметить как выполненную' }))

    expect(onToggle).toHaveBeenCalledWith('todo-1')
  })

  it('выполненная задача отображается с отмеченным чекбоксом', () => {
    renderItem({ ...todo, completed: true })

    expect(screen.getByRole('checkbox', { name: 'Отметить как невыполненную' })).toBeChecked()
  })

  it('после редактирования вызывает onRename с id и новым текстом', async () => {
    const { onRename, user } = renderItem()

    await user.click(screen.getByRole('button', { name: 'Изменить' }))
    const input = screen.getByRole('textbox', { name: 'Новый текст задачи' })
    await user.clear(input)
    await user.type(input, 'Защитить лабораторную')
    await user.click(screen.getByRole('button', { name: 'Сохранить' }))

    expect(onRename).toHaveBeenCalledWith('todo-1', 'Защитить лабораторную')
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })

  it('Escape отменяет редактирование без вызова onRename', async () => {
    const { onRename, user } = renderItem()

    await user.click(screen.getByRole('button', { name: 'Изменить' }))
    await user.type(screen.getByRole('textbox', { name: 'Новый текст задачи' }), ' черновик{Escape}')

    expect(onRename).not.toHaveBeenCalled()
    expect(screen.getByText('Сдать лабораторную')).toBeInTheDocument()
  })
})
