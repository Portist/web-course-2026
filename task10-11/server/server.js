import path from 'node:path'
import { openDatabase } from './src/db/database.js'
import { createCategoryModel } from './src/models/categoryModel.js'
import { createTransactionModel } from './src/models/transactionModel.js'
import { createApp } from './src/app.js'

const PORT = 3001
const DATABASE_FILE = path.join(import.meta.dirname, 'database.sqlite')

function start() {
  const db = openDatabase(DATABASE_FILE)
  const app = createApp({
    categoryModel: createCategoryModel(db),
    transactionModel: createTransactionModel(db),
  })

  app.listen(PORT, (error) => {
    if (error) {
      console.error(`Не удалось запустить сервер на порту ${PORT}: ${error.message}`)
      process.exit(1)
    }
    console.log(`Zen-Money API запущен: http://localhost:${PORT}`)
  })
}

start()
