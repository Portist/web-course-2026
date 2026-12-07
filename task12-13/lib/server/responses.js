export function jsonError(status, message) {
  return Response.json({ error: message }, { status })
}

export function serverError(error) {
  console.error(error)
  return jsonError(500, 'Внутренняя ошибка сервера. Попробуйте повторить запрос позже')
}

export async function readJsonBody(request) {
  try {
    return { value: await request.json() }
  } catch {
    return { error: 'Тело запроса должно быть корректным JSON' }
  }
}
