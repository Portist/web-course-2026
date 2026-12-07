import { deleteTransaction, findTransactionById, updateTransaction } from '@/lib/server/transactionModel'
import { parseId } from '@/lib/server/validation'
import { validateTransactionInput } from '@/lib/server/transactionInput'
import { jsonError, readJsonBody, serverError } from '@/lib/server/responses'

const INVALID_ID_MESSAGE = 'id операции должен быть целым положительным числом'

function notFound(id) {
  return jsonError(404, `Операция с id ${id} не найдена`)
}

export async function GET(request, { params }) {
  try {
    const id = parseId((await params).id)
    if (id === null) {
      return jsonError(400, INVALID_ID_MESSAGE)
    }
    const transaction = findTransactionById(id)
    if (!transaction) {
      return notFound(id)
    }
    return Response.json(transaction)
  } catch (error) {
    return serverError(error)
  }
}

export async function PUT(request, { params }) {
  try {
    const id = parseId((await params).id)
    if (id === null) {
      return jsonError(400, INVALID_ID_MESSAGE)
    }
    if (!findTransactionById(id)) {
      return notFound(id)
    }
    const body = await readJsonBody(request)
    if (body.error) {
      return jsonError(400, body.error)
    }
    const { value, error } = validateTransactionInput(body.value)
    if (error) {
      return jsonError(400, error)
    }
    return Response.json(updateTransaction(id, value))
  } catch (error) {
    return serverError(error)
  }
}

export async function DELETE(request, { params }) {
  try {
    const id = parseId((await params).id)
    if (id === null) {
      return jsonError(400, INVALID_ID_MESSAGE)
    }
    if (!deleteTransaction(id)) {
      return notFound(id)
    }
    return new Response(null, { status: 204 })
  } catch (error) {
    return serverError(error)
  }
}
