import { afterEach, describe, expect, it, vi } from 'vitest'
import { filterTodos } from './filters.js'

const todos = [
  { id: 'a', title: 'Купить хлеб', completed: false, createdAt: new Date(2026, 11, 3, 10).getTime() },
  { id: 'b', title: 'Сдать лабораторную', completed: true, createdAt: new Date(2026, 11, 4, 9).getTime() },
  { id: 'c', title: 'Купить подарок', completed: true, createdAt: new Date(2026, 11, 4, 18).getTime() },
]

const ids = (list) => list.map((todo) => todo.id)

describe('filterTodos', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('фильтр «Активные» оставляет только невыполненные задачи', () => {
    expect(ids(filterTodos(todos, 'active', ''))).toEqual(['a'])
  })

  it('фильтр «Выполненные» оставляет только выполненные задачи', () => {
    expect(ids(filterTodos(todos, 'completed', ''))).toEqual(['b', 'c'])
  })

  it('поиск находит подстроку без учёта регистра и пробелов по краям', () => {
    expect(ids(filterTodos(todos, 'all', '  КУПИТЬ '))).toEqual(['a', 'c'])
  })

  it('фильтр и поиск работают вместе', () => {
    expect(ids(filterTodos(todos, 'completed', 'купить'))).toEqual(['c'])
  })

  it('фильтр «За сегодня» оставляет задачи, созданные в текущий день', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 4, 20))

    expect(ids(filterTodos(todos, 'today', ''))).toEqual(['b', 'c'])
  })

  it('возвращает пустой массив, если совпадений нет', () => {
    expect(filterTodos(todos, 'all', 'отпуск')).toEqual([])
  })

  it('на пустом списке возвращает пустой массив', () => {
    expect(filterTodos([], 'active', 'хлеб')).toEqual([])
  })

  it('неизвестный id фильтра работает как «Все», а не ломает приложение', () => {
    expect(ids(filterTodos(todos, 'нет-такого-фильтра', ''))).toEqual(['a', 'b', 'c'])
  })

  it('не изменяет исходный массив', () => {
    const frozen = Object.freeze([...todos])

    expect(() => filterTodos(frozen, 'active', 'хлеб')).not.toThrow()
    expect(frozen).toHaveLength(3)
  })
})
