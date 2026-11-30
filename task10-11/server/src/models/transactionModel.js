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

export function createTransactionModel(db) {
  const selectById = db.prepare(`${SELECT_TRANSACTIONS} WHERE t.id = ?`)
  const insert = db.prepare(`
    INSERT INTO transactions (amount, category_id, date, comment)
    VALUES (@amount, @categoryId, @date, @comment)
  `)
  const update = db.prepare(`
    UPDATE transactions
    SET amount = @amount, category_id = @categoryId, date = @date, comment = @comment
    WHERE id = @id
  `)
  const remove = db.prepare('DELETE FROM transactions WHERE id = ?')

  return {
    findAll(filters) {
      const sql = `${SELECT_TRANSACTIONS} ${buildWhereClause(filters)} ORDER BY t.date DESC, t.id DESC`
      return db.prepare(sql).all(filters)
    },

    findById(id) {
      return selectById.get(id)
    },

    create(transaction) {
      const { lastInsertRowid } = insert.run(transaction)
      return selectById.get(lastInsertRowid)
    },

    update(id, transaction) {
      const { changes } = update.run({ ...transaction, id })
      return changes > 0 ? selectById.get(id) : undefined
    },

    remove(id) {
      return remove.run(id).changes > 0
    },
  }
}
