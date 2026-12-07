import { createTransaction, findTransactions } from '@/lib/server/transactionModel'
import { validateTransactionFilters } from '@/lib/server/validation'
import { validateTransactionInput } from '@/lib/server/transactionInput'
import { jsonError, readJsonBody, serverError } from '@/lib/server/responses'

export function GET(request) {
  try {
    const query = Object.fromEntries(request.nextUrl.searchParams)
    const { value: filters, error } = validateTransactionFilters(query)
    if (error) {
      return jsonError(400, error)
    }
    return Response.json(findTransactions(filters))
  } catch (error) {
    return serverError(error)
  }
}

export async function POST(request) {
  try {
    const body = await readJsonBody(request)
    if (body.error) {
      return jsonError(400, body.error)
    }
    const { value, error } = validateTransactionInput(body.value)
    if (error) {
      return jsonError(400, error)
    }
    return Response.json(createTransaction(value), { status: 201 })
  } catch (error) {
    return serverError(error)
  }
}
