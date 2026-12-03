import { NextResponse } from 'next/server'
import { DatabaseUnavailableError } from './database'

export class ApiError extends Error {
  statusCode: number

  constructor(message: string, statusCode = 500) {
    super(message)
    this.name = 'ApiError'
    this.statusCode = statusCode
  }
}

/**
 * Converts route exceptions into consistent JSON error responses.
 */
export function handleApiError(error: unknown): NextResponse {
  console.error('API Error:', error)

  if (error instanceof DatabaseUnavailableError) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 503 }
    )
  }

  if (error instanceof ApiError) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: error.statusCode }
    )
  }

  if (error && typeof error === 'object') {
    const err = error as { name?: string; code?: number; message?: string }

    if (err.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, message: 'Validation Error' },
        { status: 400 }
      )
    }

    if (err.name === 'CastError') {
      return NextResponse.json(
        { success: false, message: 'Invalid ID format' },
        { status: 400 }
      )
    }

    if (err.name === 'MongoError' && err.code === 11000) {
      return NextResponse.json(
        { success: false, message: 'Duplicate field value' },
        { status: 400 }
      )
    }
  }

  const message =
    process.env.NODE_ENV === 'production'
      ? 'Something went wrong'
      : error instanceof Error
        ? error.message
        : 'Internal Server Error'

  return NextResponse.json({ success: false, message }, { status: 500 })
}

/**
 * Safely parses JSON request bodies and returns a 400 ApiError on malformed payloads.
 */
export async function parseJsonBody(request: Request): Promise<unknown> {
  try {
    return await request.json()
  } catch {
    throw new ApiError('Invalid JSON payload', 400)
  }
}
