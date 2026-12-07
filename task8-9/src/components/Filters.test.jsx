import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Filters from './Filters.jsx'
import { FILTERS } from '../model/filters.js'

function renderFilters() {
  const props = { onFilterChange: vi.fn(), onSearchChange: vi.fn() }
  render(<Filters filters={FILTERS} activeFilterId="all" search="" {...props} />)
  return { ...props, user: userEvent.setup() }
}

describe('Filters', () => {
  it('рисует кнопку для каждого фильтра из конфига и отмечает активный', () => {
    renderFilters()

    expect(screen.getAllByRole('button')).toHaveLength(FILTERS.length)
    expect(screen.getByRole('button', { name: 'Все' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('по клику на фильтр вызывает onFilterChange с его id', async () => {
    const { onFilterChange, user } = renderFilters()

    await user.click(screen.getByRole('button', { name: 'Выполненные' }))

    expect(onFilterChange).toHaveBeenCalledWith('completed')
  })

  it('при вводе в поиск передаёт текст через onSearchChange', async () => {
    const { onSearchChange, user } = renderFilters()

    await user.type(screen.getByRole('searchbox', { name: 'Поиск по задачам' }), 'х')

    expect(onSearchChange).toHaveBeenCalledWith('х')
  })
})
