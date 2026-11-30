import { memo } from 'react'

function Stats({ total, active, completed }) {
  return (
    <dl className="stats">
      <div className="stats__item">
        <dt>Всего</dt>
        <dd>{total}</dd>
      </div>
      <div className="stats__item">
        <dt>Активные</dt>
        <dd>{active}</dd>
      </div>
      <div className="stats__item">
        <dt>Выполненные</dt>
        <dd>{completed}</dd>
      </div>
    </dl>
  )
}

export default memo(Stats)
