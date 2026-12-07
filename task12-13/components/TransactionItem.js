import Link from 'next/link'
import TransactionForm from '@/components/TransactionForm'
import { TYPE_LABELS } from '@/lib/client/finance'
import { formatDate, formatSignedMoney } from '@/lib/client/format'

export default function TransactionItem({ transaction, categories, isEditing, onEdit, onCancelEdit, onSave, onDelete }) {
  if (isEditing) {
    return (
      <li className="transaction transaction--editing">
        <TransactionForm
          categories={categories}
          initial={transaction}
          submitLabel="Сохранить изменения"
          onSubmit={(value) => onSave(transaction.id, value)}
          onCancel={onCancelEdit}
        />
      </li>
    )
  }

  return (
    <li className={`transaction transaction--${transaction.type}`}>
      <div className="transaction__main">
        <Link className="transaction__category" href={`/transaction/${transaction.id}`}>
          {transaction.category_name}
        </Link>
        {transaction.comment && <span className="transaction__comment">{transaction.comment}</span>}
      </div>
      <time className="transaction__date" dateTime={transaction.date}>
        {formatDate(transaction.date)}
      </time>
      <span className="transaction__amount">
        <span className="visually-hidden">{TYPE_LABELS[transaction.type]}: </span>
        {formatSignedMoney(transaction.amount, transaction.type)}
      </span>
      <div className="transaction__actions">
        <button className="button button--quiet" type="button" onClick={() => onEdit(transaction.id)}>
          Изменить
        </button>
        <button className="button button--quiet button--danger" type="button" onClick={() => onDelete(transaction)}>
          Удалить
        </button>
      </div>
    </li>
  )
}
