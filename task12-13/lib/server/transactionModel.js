import { getDb } from '@/lib/db'

const SELECT_TRANSACTIONS = `
  SELECT t.id, t.amount, t.category_id, t.date, t.comment, c.name AS category_name, c.type
  FROM transactions t
  JOIN categories c ON c.id = t.category_id
`

const FILTER_CONDITIONS = {
  categoryId: 't.category_id = @categoryId',
  type: 'c.type = @type',
  from: 't.date >= @from',
  to: 't.date <= @to',
}

function buildWhereClause(filters) {
  const conditions = Object.keys(FILTER_CONDITIONS)
    .filter((key) => filters[key] !== undefined)
    .map((key) => FILTER_CONDITIONS[key])
  return conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''
}

export function findTransactions(filters) {
  const sql = `${SELECT_TRANSACTIONS} ${buildWhereClause(filters)} ORDER BY t.date DESC, t.id DESC`
  return getDb().prepare(sql).all(filters)
}

export function findTransactionById(id) {
  return getDb().prepare(`${SELECT_TRANSACTIONS} WHERE t.id = ?`).get(id)
}

export function createTransaction(transaction) {
  const { lastInsertRowid } = getDb()
    .prepare(`
      INSERT INTO transactions (amount, category_id, date, comment)
      VALUES (@amount, @categoryId, @date, @comment)
    `)
    .run(transaction)
  return findTransactionById(lastInsertRowid)
}

export function updateTransaction(id, transaction) {
  const { changes } = getDb()
    .prepare(`
      UPDATE transactions
      SET amount = @amount, category_id = @categoryId, date = @date, comment = @comment
      WHERE id = @id
    `)
    .run({ ...transaction, id })
  return changes > 0 ? findTransactionById(id) : undefined
}

export function deleteTransaction(id) {
  return getDb().prepare('DELETE FROM transactions WHERE id = ?').run(id).changes > 0
}
