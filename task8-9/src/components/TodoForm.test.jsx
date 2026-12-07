import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import TodoForm from './TodoForm.jsx'

function renderForm() {
  const onAdd = vi.fn()
  render(<TodoForm onAdd={onAdd} />)
  return {
    onAdd,
    user: userEvent.setup(),
    input: screen.getByRole('textbox', { name: 'Текст задачи' }),
    status: screen.getByRole('combobox', { name: 'Статус новой задачи' }),
    button: screen.getByRole('button', { name: 'Добавить' }),
  }
}

describe('TodoForm', () => {
  it('рендерит поле ввода, выбор статуса и кнопку «Добавить»', () => {
    const { input, status, button } = renderForm()

    expect(input).toBeInTheDocument()
    expect(status).toHaveValue('active')
    expect(button).toBeInTheDocument()
  })

  it('по клику на «Добавить» вызывает onAdd с текстом и статусом и очищает поле', async () => {
    const { onAdd, user, input, button } = renderForm()

    await user.type(input, 'Купить хлеб')
    await user.click(button)

    expect(onAdd).toHaveBeenCalledTimes(1)
    expect(onAdd).toHaveBeenCalledWith('Купить хлеб', false)
    expect(input).toHaveValue('')
  })

  it('передаёт статус «Выполненная» и добавляет задачу по Enter', async () => {
    const { onAdd, user, input, status } = renderForm()

    await user.selectOptions(status, 'completed')
    await user.type(input, 'Сдать отчёт{Enter}')

    expect(onAdd).toHaveBeenCalledWith('Сдать отчёт', true)
  })

  it('не вызывает onAdd для пустого текста или одних пробелов', async () => {
    const { onAdd, user, input, button } = renderForm()

    expect(button).toBeDisabled()
    await user.type(input, '    {Enter}')

    expect(button).toBeDisabled()
    expect(onAdd).not.toHaveBeenCalled()
  })
})
