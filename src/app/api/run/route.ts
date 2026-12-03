import { NextRequest, NextResponse } from 'next/server'
import { CodeExecutor } from '@/lib/codeExecutor'
import { checkRateLimit } from '@/lib/rateLimit'
import { codeExecutionSchema, validatePayload } from '@/lib/validation'
import { handleApiError, parseJsonBody } from '@/lib/apiError'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

interface RunBody {
  code: string
  language: 'python' | 'javascript'
}

export async function POST(request: NextRequest) {
  const limited = checkRateLimit(request)
  if (limited) return limited

  try {
    const body = await parseJsonBody(request)
    const { value, errorResponse } = validatePayload<RunBody>(codeExecutionSchema, body)
    if (errorResponse || !value) return errorResponse!

    const result = await CodeExecutor.executeCode(value.code, value.language)
    return NextResponse.json(result, { status: 200 })
  } catch (error) {
    return handleApiError(error)
  }
}
