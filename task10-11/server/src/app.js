import express from 'express'
import cors from 'cors'
import { createCategoryRouter } from './routes/categoryRoutes.js'
import { createTransactionRouter } from './routes/transactionRoutes.js'
import { sendError, sendServerError } from './http/responses.js'

export function createApp({ categoryModel, transactionModel }) {
  const app = express()

  app.use(cors())
  app.use(express.json())

  app.use('/categories', createCategoryRouter(categoryModel))
  app.use('/transactions', createTransactionRouter(transactionModel, categoryModel))

  app.use((req, res) => {
    sendError(res, 404, `Маршрут ${req.method} ${req.path} не найден`)
  })

  app.use((error, req, res, next) => {
    if (res.headersSent) {
      return next(error)
    }
    if (error.type === 'entity.parse.failed') {
      return sendError(res, 400, 'Тело запроса должно быть корректным JSON')
    }
    sendServerError(res, error)
  })

  return app
}
