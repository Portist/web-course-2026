import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import Database from 'better-sqlite3'

const DATABASE_FILE_NAME = 'database.sqlite'

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('income', 'expense'))
  );

  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    amount REAL NOT NULL,
    category_id INTEGER NOT NULL,
    date TEXT NOT NULL,
    comment TEXT,
    FOREIGN KEY (category_id) REFERENCES categories(id)
  );
`

const DEFAULT_CATEGORIES = [
  { name: 'Еда', type: 'expense' },
  { name: 'Транспорт', type: 'expense' },
  { name: 'Зарплата', type: 'income' },
]

function resolveDatabaseFile() {
  const directory = process.env.VERCEL ? os.tmpdir() : path.join(process.cwd(), 'data')
  fs.mkdirSync(directory, { recursive: true })
  return path.join(directory, DATABASE_FILE_NAME)
}

function seedCategories(db) {
  const { count } = db.prepare('SELECT COUNT(*) AS count FROM categories').get()
  if (count > 0) {
    return
  }
  const insert = db.prepare('INSERT INTO categories (name, type) VALUES (@name, @type)')
  const insertAll = db.transaction((categories) => categories.forEach((category) => insert.run(category)))
  insertAll(DEFAULT_CATEGORIES)
}

function openDatabase() {
  const db = new Database(resolveDatabaseFile())
  db.pragma('foreign_keys = ON')
  db.exec(SCHEMA)
  seedCategories(db)
  return db
}

function createConnectionProvider() {
  let connection = null
  return function getDb() {
    if (!connection) {
      connection = openDatabase()
    }
    return connection
  }
}

export const getDb = createConnectionProvider()
