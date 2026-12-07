import { TYPE_LABELS } from '@/lib/client/finance'
import { formatLongDate, formatSignedMoney } from '@/lib/client/format'

export default function TransactionDetails({ transaction }) {
  return (
    <article className={`details details--${transaction.type}`}>
      <p className="details__type">{TYPE_LABELS[transaction.type]}</p>
      <p className="details__amount">{formatSignedMoney(transaction.amount, transaction.type)}</p>
      <dl className="details__list">
        <div className="details__row">
          <dt>Категория</dt>
          <dd>{transaction.category_name}</dd>
        </div>
        <div className="details__row">
          <dt>Дата</dt>
          <dd>
            <time dateTime={transaction.date}>{formatLongDate(transaction.date)}</time>
          </dd>
        </div>
        <div className="details__row">
          <dt>Комментарий</dt>
          <dd>{transaction.comment || 'Без комментария'}</dd>
        </div>
        <div className="details__row">
          <dt>Номер операции</dt>
          <dd>#{transaction.id}</dd>
        </div>
      </dl>
    </article>
  )
}
