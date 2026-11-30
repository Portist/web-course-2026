import { Router } from 'express'
import { parseId, validateTransaction, validateTransactionFilters } from '../validation/validators.js'
import { sendError, sendServerError } from '../http/responses.js'

export function createTransactionRouter(transactionModel, categoryModel) {
  const router = Router()

  const validateBody = (body) => {
    const result = validateTransaction(body)
    if (!result.error && !categoryModel.findById(result.value.categoryId)) {
      return { error: `Категория с id ${result.value.categoryId} не существует` }
    }
    return result
  }

  router.get('/', (req, res) => {
    try {
      const { value: filters, error } = validateTransactionFilters(req.query)
      if (error) {
        return sendError(res, 400, error)
      }
      res.json(transactionModel.findAll(filters))
    } catch (error) {
      sendServerError(res, error)
    }
  })

  router.post('/', (req, res) => {
    try {
      const { value, error } = validateBody(req.body)
      if (error) {
        return sendError(res, 400, error)
      }
      res.status(201).json(transactionModel.create(value))
    } catch (error) {
      sendServerError(res, error)
    }
  })

  router.put('/:id', (req, res) => {
    try {
      const id = parseId(req.params.id)
      if (id === null) {
        return sendError(res, 400, 'id операции должен быть целым положительным числом')
      }
      if (!transactionModel.findById(id)) {
        return sendError(res, 404, `Операция с id ${id} не найдена`)
      }
      const { value, error } = validateBody(req.body)
      if (error) {
        return sendError(res, 400, error)
      }
      res.json(transactionModel.update(id, value))
    } catch (error) {
      sendServerError(res, error)
    }
  })

  router.delete('/:id', (req, res) => {
    try {
      const id = parseId(req.params.id)
      if (id === null) {
        return sendError(res, 400, 'id операции должен быть целым положительным числом')
      }
      if (!transactionModel.remove(id)) {
        return sendError(res, 404, `Операция с id ${id} не найдена`)
      }
      res.status(204).end()
    } catch (error) {
      sendServerError(res, error)
    }
  })

  return router
}
