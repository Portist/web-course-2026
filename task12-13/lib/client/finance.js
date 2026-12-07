const MAX_AMOUNT = 1_000_000_000
const MAX_COMMENT_LENGTH = 200
const MAX_CATEGORY_NAME_LENGTH = 50

export const TYPE_LABELS = { income: 'Доход', expense: 'Расход' }

export function todayIso() {
  const now = new Date()
  const pad = (value) => String(value).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

export function filterCategoriesByType(categories, type) {
  const suitable = type ? categories.filter((category) => category.type === type) : categories
  return [...suitable].sort((first, second) => first.name.localeCompare(second.name, 'ru'))
}

export function calculateSummary(transactions) {
  const sumByType = (type) =>
    transactions
      .filter((transaction) => transaction.type === type)
      .reduce((sum, transaction) => sum + transaction.amount, 0)
  const income = sumByType('income')
  const expense = sumByType('expense')
  return { income, expense, balance: income - expense }
}

export function validateTransactionForm(form) {
  const amount = Number(form.amount.replace(',', '.'))
  if (form.amount.trim() === '' || !Number.isFinite(amount) || amount <= 0) {
    return { error: 'Введите сумму больше нуля' }
  }
  if (amount > MAX_AMOUNT) {
    return { error: 'Сумма слишком большая' }
  }
  if (!form.categoryId) {
    return { error: 'Выберите категорию или создайте новую' }
  }
  if (!form.date) {
    return { error: 'Укажите дату операции' }
  }
  const comment = form.comment.trim()
  if (comment.length > MAX_COMMENT_LENGTH) {
    return { error: `Комментарий должен быть не длиннее ${MAX_COMMENT_LENGTH} символов` }
  }
  return {
    value: {
      amount: Math.round(amount * 100) / 100,
      category_id: Number(form.categoryId),
      date: form.date,
      comment,
    },
  }
}

export function validateCategoryForm(form, categories) {
  const name = form.name.trim()
  if (!name) {
    return { error: 'Введите название категории' }
  }
  if (name.length > MAX_CATEGORY_NAME_LENGTH) {
    return { error: `Название должно быть не длиннее ${MAX_CATEGORY_NAME_LENGTH} символов` }
  }
  const isDuplicate = categories.some(
    (category) => category.type === form.type && category.name.toLowerCase() === name.toLowerCase(),
  )
  if (isDuplicate) {
    return { error: 'Такая категория уже есть' }
  }
  return { value: { name, type: form.type } }
}

export function normalizeFilters(filters, categories) {
  const available = filterCategoriesByType(categories, filters.type)
  const hasCategory = available.some((category) => String(category.id) === filters.category_id)
  return hasCategory || filters.category_id === '' ? filters : { ...filters, category_id: '' }
}

export function validateFilters(filters) {
  if (filters.from && filters.to && filters.from > filters.to) {
    return 'Дата «с» не может быть позже даты «по»'
  }
  return null
}
