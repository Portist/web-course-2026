import { categoryExists, createCategory, findAllCategories } from '@/lib/server/categoryModel'
import { validateCategory } from '@/lib/server/validation'
import { jsonError, readJsonBody, serverError } from '@/lib/server/responses'

export function GET() {
  try {
    return Response.json(findAllCategories())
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
    const { value, error } = validateCategory(body.value)
    if (error) {
      return jsonError(400, error)
    }
    if (categoryExists(value.name, value.type)) {
      return jsonError(400, `Категория «${value.name}» с таким типом уже существует`)
    }
    return Response.json(createCategory(value), { status: 201 })
  } catch (error) {
    return serverError(error)
  }
}
