import { NextRequest, NextResponse } from 'next/server'
import { connectDatabase } from '@/lib/database'
import { Submission } from '@/models/Submission'
import { checkRateLimit } from '@/lib/rateLimit'
import { submissionIdSchema, validatePayload } from '@/lib/validation'
import { ApiError, handleApiError } from '@/lib/apiError'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

interface RouteContext {
  params: { id: string } | Promise<{ id: string }>
}

async function resolveValidatedId(context: RouteContext) {
  const resolvedParams = await Promise.resolve(context.params)
  return validatePayload<{ id: string }>(
    submissionIdSchema,
    resolvedParams,
    'Invalid submission ID'
  )
}

export async function GET(request: NextRequest, context: RouteContext) {
  const limited = checkRateLimit(request)
  if (limited) return limited

  try {
    const { value, errorResponse } = await resolveValidatedId(context)
    if (errorResponse || !value) return errorResponse!

    await connectDatabase()

    const submission = await Submission.findById(value.id).select('-__v')
    if (!submission) {
      throw new ApiError('Submission not found', 404)
    }

    return NextResponse.json(
      {
        success: true,
        data: submission,
      },
      { status: 200 }
    )
  } catch (error) {
    return handleApiError(error)
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const limited = checkRateLimit(request)
  if (limited) return limited

  try {
    const { value, errorResponse } = await resolveValidatedId(context)
    if (errorResponse || !value) return errorResponse!

    await connectDatabase()

    const submission = await Submission.findByIdAndDelete(value.id)
    if (!submission) {
      throw new ApiError('Submission not found', 404)
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Submission deleted successfully',
      },
      { status: 200 }
    )
  } catch (error) {
    return handleApiError(error)
  }
}
