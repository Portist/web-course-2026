import { formatMoney } from '@/lib/client/format'

export default function Summary({ income, expense, balance }) {
  return (
    <section className="summary" aria-labelledby="summary-title">
      <h2 id="summary-title" className="visually-hidden">
        Сводка по выбранным операциям
      </h2>
      <dl className="summary__list">
        <div className="summary__item summary__item--balance">
          <dt>Баланс</dt>
          <dd className={balance < 0 ? 'is-negative' : undefined}>{formatMoney(balance)}</dd>
        </div>
        <div className="summary__item summary__item--income">
          <dt>Доходы</dt>
          <dd>{formatMoney(income)}</dd>
        </div>
        <div className="summary__item summary__item--expense">
          <dt>Расходы</dt>
          <dd>{formatMoney(expense)}</dd>
        </div>
      </dl>
    </section>
  )
}
