import { describe, expect, it } from 'vitest'
import { sortTodos } from './sorts.js'

const todos = [
  { id: 'a', title: 'банан', completed: false, createdAt: 200 },
  { id: 'b', title: 'Арбуз', completed: false, createdAt: 300 },
  { id: 'c', title: 'яблоко', completed: true, createdAt: 100 },
  { id: 'd', title: 'Вишня', completed: false, createdAt: 400 },
]

const titles = (list) => list.map((todo) => todo.title)

describe('sortTodos', () => {
  it('«Сначала новые» ставит последние добавленные задачи наверх', () => {
    expect(titles(sortTodos(todos, 'newest'))).toEqual(['Вишня', 'Арбуз', 'банан', 'яблоко'])
  })

  it('«Сначала старые» ставит первые добавленные задачи наверх', () => {
    expect(titles(sortTodos(todos, 'oldest'))).toEqual(['яблоко', 'банан', 'Арбуз', 'Вишня'])
  })

  it('«А → Я» сортирует по алфавиту без учёта регистра', () => {
    expect(titles(sortTodos(todos, 'title-asc'))).toEqual(['Арбуз', 'банан', 'Вишня', 'яблоко'])
  })

  it('«Я → А» сортирует в обратном алфавитном порядке', () => {
    expect(titles(sortTodos(todos, 'title-desc'))).toEqual(['яблоко', 'Вишня', 'банан', 'Арбуз'])
  })

  it('не мутирует исходный массив, а возвращает новый', () => {
    const frozen = Object.freeze([...todos])

    const result = sortTodos(frozen, 'title-asc')

    expect(result).not.toBe(frozen)
    expect(titles(frozen)).toEqual(['банан', 'Арбуз', 'яблоко', 'Вишня'])
  })

  it('неизвестная сортировка работает как сортировка по умолчанию — «Сначала новые»', () => {
    expect(titles(sortTodos(todos, 'нет-такой-сортировки'))).toEqual(titles(sortTodos(todos, 'newest')))
  })

  it('для пустого списка возвращает пустой массив', () => {
    expect(sortTodos([], 'title-asc')).toEqual([])
  })
})
