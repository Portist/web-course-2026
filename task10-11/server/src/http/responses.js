export function sendError(res, status, message) {
  return res.status(status).json({ error: message })
}

export function sendServerError(res, error) {
  console.error(error)
  return sendError(res, 500, 'Внутренняя ошибка сервера. Попробуйте повторить запрос позже')
}
