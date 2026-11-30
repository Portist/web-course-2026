import { Router } from 'express'
import { validateCategory } from '../validation/validators.js'
import { sendError, sendServerError } from '../http/responses.js'

export function createCategoryRouter(categoryModel) {
  const router = Router()

  router.get('/', (req, res) => {
    try {
      res.json(categoryModel.findAll())
    } catch (error) {
      sendServerError(res, error)
    }
  })

  router.post('/', (req, res) => {
    try {
      const { value, error } = validateCategory(req.body)
      if (error) {
        return sendError(res, 400, error)
      }
      if (categoryModel.existsByName(value.name, value.type)) {
        return sendError(res, 400, `Категория «${value.name}» с таким типом уже существует`)
      }
      res.status(201).json(categoryModel.create(value))
    } catch (error) {
      sendServerError(res, error)
    }
  })

  return router
}
