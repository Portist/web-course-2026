import { memo, useId } from 'react'

function Filters({ filters, activeFilterId, onFilterChange, search, onSearchChange }) {
  const searchId = useId()

  return (
    <div className="filters">
      <div className="filters__group" role="group" aria-label="Фильтр задач">
        {filters.map((filter) => (
          <button
            key={filter.id}
            className="chip"
            type="button"
            aria-pressed={filter.id === activeFilterId}
            onClick={() => onFilterChange(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <label className="visually-hidden" htmlFor={searchId}>
        Поиск по задачам
      </label>
      <input
        id={searchId}
        className="field filters__search"
        type="search"
        placeholder="Поиск по тексту"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  )
}

export default memo(Filters)
