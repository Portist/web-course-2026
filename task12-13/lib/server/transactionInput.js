import { findCategoryById } from '@/lib/server/categoryModel'
import { validateTransaction } from '@/lib/server/validation'

export function validateTransactionInput(body) {
  const result = validateTransaction(body)
  if (!result.error && !findCategoryById(result.value.categoryId)) {
    return { error: `Категория с id ${result.value.categoryId} не существует` }
  }
  return result
}
