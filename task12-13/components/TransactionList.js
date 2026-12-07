import TransactionItem from '@/components/TransactionItem'

export default function TransactionList({ transactions, categories, editingId, isLoading, emptyText, onEdit, onCancelEdit, onSave, onDelete }) {
  if (transactions.length === 0) {
    return <p className="list-status">{isLoading ? 'Загрузка операций…' : emptyText}</p>
  }

  return (
    <ul className={isLoading ? 'transactions is-loading' : 'transactions'} aria-busy={isLoading}>
      {transactions.map((transaction) => (
        <TransactionItem
          key={transaction.id}
          transaction={transaction}
          categories={categories}
          isEditing={transaction.id === editingId}
          onEdit={onEdit}
          onCancelEdit={onCancelEdit}
          onSave={onSave}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
