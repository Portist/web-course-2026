export function createCategoryModel(db) {
  const selectAll = db.prepare('SELECT id, name, type FROM categories ORDER BY type, name')
  const selectById = db.prepare('SELECT id, name, type FROM categories WHERE id = ?')
  const insert = db.prepare('INSERT INTO categories (name, type) VALUES (@name, @type)')

  return {
    findAll() {
      return selectAll.all()
    },

    findById(id) {
      return selectById.get(id)
    },

    existsByName(name, type) {
      const normalizedName = name.toLowerCase()
      return selectAll
        .all()
        .some((category) => category.type === type && category.name.toLowerCase() === normalizedName)
    },

    create(category) {
      const { lastInsertRowid } = insert.run(category)
      return selectById.get(lastInsertRowid)
    },
  }
}
