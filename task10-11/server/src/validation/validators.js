const TYPES = ['income', 'expense']
const ID_PATTERN = /^[1-9]\d*$/
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const MAX_CATEGORY_NAME_LENGTH = 50
const MAX_COMMENT_LENGTH = 200
const MAX_AMOUNT = 1_000_000_000

function invalid(error) {
  return { error }
}

function valid(value) {
  return { value }
}

function isPresent(value) {
  return value !== undefined && value !== ''
}

export function parseId(value) {
  return ID_PATTERN.test(String(value)) ? Number(value) : null
}

export function isValidDate(value) {
  if (typeof value !== 'string' || !DATE_PATTERN.test(value)) {
    return false
  }
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}

export function validateCategory(body) {
  const { name, type } = body ?? {}
  const cleanName = typeof name === 'string' ? name.trim() : ''
  if (!cleanName) {
    return invalid('Поле name обязательно и должно быть непустой строкой')
  }
  if (cleanName.length > MAX_CATEGORY_NAME_LENGTH) {
    return invalid(`Название категории должно быть не длиннее ${MAX_CATEGORY_NAME_LENGTH} символов`)
  }
  if (!TYPES.includes(type)) {
    return invalid('Поле type должно быть "income" или "expense"')
  }
  return valid({ name: cleanName, type })
}

export function validateTransaction(body) {
  const { amount, category_id: categoryId, date, comment } = body ?? {}
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {
    return invalid('Поле amount должно быть числом больше 0')
  }
  if (amount > MAX_AMOUNT) {
    return invalid(`Поле amount не может быть больше ${MAX_AMOUNT}`)
  }
  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    return invalid('Поле category_id должно быть целым положительным числом')
  }
  if (!isValidDate(date)) {
    return invalid('Поле date должно быть датой в формате ГГГГ-ММ-ДД')
  }
  if (comment !== undefined && comment !== null && typeof comment !== 'string') {
    return invalid('Поле comment должно быть строкой')
  }
  const cleanComment = typeof comment === 'string' ? comment.trim() : ''
  if (cleanComment.length > MAX_COMMENT_LENGTH) {
    return invalid(`Комментарий должен быть не длиннее ${MAX_COMMENT_LENGTH} символов`)
  }
  return valid({ amount, categoryId, date, comment: cleanComment || null })
}

export function validateTransactionFilters(query) {
  const { category_id: categoryId, type, from, to } = query
  const filters = {}
  if (isPresent(categoryId)) {
    filters.categoryId = parseId(categoryId)
    if (filters.categoryId === null) {
      return invalid('Параметр category_id должен быть целым положительным числом')
    }
  }
  if (isPresent(type)) {
    if (!TYPES.includes(type)) {
      return invalid('Параметр type должен быть "income" или "expense"')
    }
    filters.type = type
  }
  if (isPresent(from)) {
    if (!isValidDate(from)) {
      return invalid('Параметр from должен быть датой в формате ГГГГ-ММ-ДД')
    }
    filters.from = from
  }
  if (isPresent(to)) {
    if (!isValidDate(to)) {
      return invalid('Параметр to должен быть датой в формате ГГГГ-ММ-ДД')
    }
    filters.to = to
  }
  if (filters.from && filters.to && filters.from > filters.to) {
    return invalid('Дата from не может быть позже даты to')
  }
  return valid(filters)
}
