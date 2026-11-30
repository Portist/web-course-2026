import { memo, useId } from 'react'

function SortSelect({ sorts, activeSortId, onSortChange }) {
  const selectId = useId()

  return (
    <div className="sort">
      <label className="sort__label" htmlFor={selectId}>
        Сортировка
      </label>
      <select
        id={selectId}
        className="field"
        value={activeSortId}
        onChange={(event) => onSortChange(event.target.value)}
      >
        {sorts.map((sort) => (
          <option key={sort.id} value={sort.id}>
            {sort.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default memo(SortSelect)
