import { getDb } from '@/lib/db'

const SELECT_CATEGORIES = 'SELECT id, name, type FROM categories'

export function findAllCategories() {
  return getDb().prepare(`${SELECT_CATEGORIES} ORDER BY type, name`).all()
}

export function findCategoryById(id) {
  return getDb().prepare(`${SELECT_CATEGORIES} WHERE id = ?`).get(id)
}

export function categoryExists(name, type) {
  const normalizedName = name.toLowerCase()
  return findAllCategories().some(
    (category) => category.type === type && category.name.toLowerCase() === normalizedName,
  )
}

export function createCategory(category) {
  const { lastInsertRowid } = getDb()
    .prepare('INSERT INTO categories (name, type) VALUES (@name, @type)')
    .run(category)
  return findCategoryById(lastInsertRowid)
}
