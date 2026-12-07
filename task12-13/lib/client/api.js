const API_URL = '/api'
const NETWORK_ERROR_MESSAGE = 'Нет связи с сервером. Проверьте, что приложение запущено, и обновите страницу.'

function createApiError(message, status) {
  const error = new Error(message)
  error.status = status
  return error
}

export function buildQuery(filters) {
  const params = new URLSearchParams(Object.entries(filters).filter(([, value]) => value !== ''))
  const query = params.toString()
  return query ? `?${query}` : ''
}

async function send(path, method, body) {
  try {
    return await fetch(`${API_URL}${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw createApiError(NETWORK_ERROR_MESSAGE, 0)
  }
}

async function readJson(response) {
  try {
    return await response.json()
  } catch {
    return null
  }
}

async function request(path, { method = 'GET', body } = {}) {
  const response = await send(path, method, body)
  if (response.status === 204) {
    return null
  }
  const data = await readJson(response)
  if (!response.ok) {
    throw createApiError(data?.error ?? `Ошибка сервера (${response.status})`, response.status)
  }
  return data
}

export function getCategories() {
  return request('/categories')
}

export function createCategory(category) {
  return request('/categories', { method: 'POST', body: category })
}

export function getTransactions(filters) {
  return request(`/transactions${buildQuery(filters)}`)
}

export function getTransaction(id) {
  return request(`/transactions/${encodeURIComponent(id)}`)
}

export function createTransaction(transaction) {
  return request('/transactions', { method: 'POST', body: transaction })
}

export function updateTransaction(id, transaction) {
  return request(`/transactions/${id}`, { method: 'PUT', body: transaction })
}

export function deleteTransaction(id) {
  return request(`/transactions/${id}`, { method: 'DELETE' })
}
