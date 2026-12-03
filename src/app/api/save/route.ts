import { NextRequest, NextResponse } from 'next/server'
import { connectDatabase } from '@/lib/database'
import { Submission } from '@/models/Submission'
import { checkRateLimit } from '@/lib/rateLimit'
import { saveSubmissionSchema, validatePayload } from '@/lib/validation'
import { handleApiError, parseJsonBody } from '@/lib/apiError'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

interface SaveBody {
  code: string
  language: 'python' | 'javascript'
  output?: string
  error?: string
  executionTime: number
  user: string
}

export async function POST(request: NextRequest) {
  const limited = checkRateLimit(request)
  if (limited) return limited

  try {
    const body = await parseJsonBody(request)
    const { value, errorResponse } = validatePayload<SaveBody>(saveSubmissionSchema, body)
    if (errorResponse || !value) return errorResponse!

    await connectDatabase()

    const submission = new Submission(value)
    await submission.save()

    return NextResponse.json(
      {
        success: true,
        message: 'Submission saved successfully',
        data: submission,
      },
      { status: 201 }
    )
  } catch (error) {
    return handleApiError(error)
  }
}
