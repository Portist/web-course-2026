import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import App from './App.jsx'

const getStat = (label) => screen.getByText(label, { selector: 'dt' }).nextElementSibling.textContent

const getTitles = () => screen.queryAllByRole('listitem').map((item) => item.querySelector('.todo__title').textContent)

async function addTask(user, title) {
  await user.type(screen.getByRole('textbox', { name: 'Текст задачи' }), `${title}{Enter}`)
}

describe('App', () => {
  it('добавленная задача появляется в списке и в счётчиках', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByText('Список пуст. Добавьте первую задачу.')).toBeInTheDocument()
    await addTask(user, 'Купить хлеб')

    expect(getTitles()).toEqual(['Купить хлеб'])
    expect(getStat('Всего')).toBe('1')
    expect(getStat('Активные')).toBe('1')
  })

  it('отмеченная задача попадает в фильтр «Выполненные», а неотмеченная — нет', async () => {
    const user = userEvent.setup()
    render(<App />)
    await addTask(user, 'Купить хлеб')
    await addTask(user, 'Сдать отчёт')

    await user.click(screen.getAllByRole('checkbox', { name: 'Отметить как выполненную' })[0])
    await user.click(screen.getByRole('button', { name: 'Выполненные' }))

    expect(getTitles()).toEqual(['Сдать отчёт'])
    expect(getStat('Выполненные')).toBe('1')
  })

  it('сохраняет задачи в localStorage и восстанавливает их после перезапуска', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<App />)
    await addTask(user, 'Позвонить маме')
    unmount()

    render(<App />)

    expect(getTitles()).toEqual(['Позвонить маме'])
  })

  it('загружает примеры задач с сервера через fetch', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        { id: 1, title: 'delectus aut autem', completed: false },
        { id: 2, title: 'quis ut nam facilis', completed: true },
      ],
    })
    vi.stubGlobal('fetch', fetchMock)
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Загрузить примеры задач' }))

    expect(await screen.findByText('Добавлено задач: 2')).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining('_limit=10'))
    expect(getStat('Всего')).toBe('2')
  })

  it('при ошибке сервера показывает понятное сообщение и не меняет список', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }))
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Загрузить примеры задач' }))

    expect(await screen.findByText(/Не удалось загрузить задачи/)).toBeInTheDocument()
    expect(getStat('Всего')).toBe('0')
  })
})
