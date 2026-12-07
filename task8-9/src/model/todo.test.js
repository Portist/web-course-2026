import { describe, expect, it } from 'vitest'
import { countStats, createTodo, isTodo, isValidTitle, removeTodo, renameTodo, toggleTodo } from './todo.js'

const todos = [
  { id: 'a', title: 'Купить хлеб', completed: false, createdAt: 1 },
  { id: 'b', title: 'Сдать лабораторную', completed: true, createdAt: 2 },
  { id: 'c', title: 'Позвонить маме', completed: false, createdAt: 3 },
]

describe('isValidTitle', () => {
  it('принимает обычный текст задачи', () => {
    expect(isValidTitle('Купить хлеб')).toBe(true)
  })

  it('отклоняет пустую строку и строку из одних пробелов', () => {
    expect(isValidTitle('')).toBe(false)
    expect(isValidTitle('    ')).toBe(false)
  })
})

describe('createTodo', () => {
  it('обрезает пробелы по краям и по умолчанию создаёт невыполненную задачу', () => {
    const todo = createTodo('  Прочитать книгу  ', undefined, 100)

    expect(todo).toMatchObject({ title: 'Прочитать книгу', completed: false, createdAt: 100 })
    expect(typeof todo.id).toBe('string')
  })

  it('даёт каждой задаче уникальный id', () => {
    const ids = new Set(Array.from({ length: 50 }, () => createTodo('Задача').id))

    expect(ids.size).toBe(50)
  })
})

describe('toggleTodo', () => {
  it('меняет статус только у нужной задачи, остальные объекты не пересоздаёт', () => {
    const result = toggleTodo(todos, 'a')

    expect(result[0].completed).toBe(true)
    expect(result[1]).toBe(todos[1])
    expect(result[2]).toBe(todos[2])
    expect(todos[0].completed).toBe(false)
  })

  it('с несуществующим id возвращает задачи без изменений', () => {
    expect(toggleTodo(todos, 'нет-такого')).toEqual(todos)
  })
})

describe('renameTodo и removeTodo', () => {
  it('renameTodo меняет текст нужной задачи и обрезает пробелы', () => {
    expect(renameTodo(todos, 'c', '  Позвонить папе ')[2].title).toBe('Позвонить папе')
  })

  it('removeTodo удаляет задачу по id и не трогает исходный массив', () => {
    const result = removeTodo(todos, 'b')

    expect(result.map((todo) => todo.id)).toEqual(['a', 'c'])
    expect(todos).toHaveLength(3)
  })
})

describe('countStats', () => {
  it('считает всего, активные и выполненные задачи', () => {
    expect(countStats(todos)).toEqual({ total: 3, active: 2, completed: 1 })
  })

  it('для пустого списка возвращает нули', () => {
    expect(countStats([])).toEqual({ total: 0, active: 0, completed: 0 })
  })
})

describe('isTodo', () => {
  it('принимает корректную задачу', () => {
    expect(isTodo(todos[0])).toBe(true)
  })

  it('отклоняет некорректные данные, например испорченные записи из localStorage', () => {
    expect(isTodo(null)).toBe(false)
    expect(isTodo('задача')).toBe(false)
    expect(isTodo({ id: 'a', title: 'Без статуса', createdAt: 1 })).toBe(false)
    expect(isTodo({ id: 1, title: 'Число вместо строки', completed: false, createdAt: 1 })).toBe(false)
  })
})
