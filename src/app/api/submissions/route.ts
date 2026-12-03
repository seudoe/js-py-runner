import { NextRequest, NextResponse } from 'next/server'
import { connectDatabase } from '@/lib/database'
import { Submission } from '@/models/Submission'
import { checkRateLimit } from '@/lib/rateLimit'
import { handleApiError } from '@/lib/apiError'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const limited = checkRateLimit(request)
  if (limited) return limited

  try {
    await connectDatabase()

    const { searchParams } = new URL(request.url)
    const page = Math.max(1, Number.parseInt(searchParams.get('page') || '1', 10) || 1)
    const limit = Math.min(Math.max(1, Number.parseInt(searchParams.get('limit') || '20', 10) || 20), 100)
    const language = searchParams.get('language')

    const filter: Record<string, string> = {}
    if (language && ['python', 'javascript'].includes(language)) {
      filter.language = language
    }

    const skip = (page - 1) * limit

    const [submissions, total] = await Promise.all([
      Submission.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select('-__v'),
      Submission.countDocuments(filter),
    ])

    return NextResponse.json(
      {
        success: true,
        data: submissions,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      },
      { status: 200 }
    )
  } catch (error) {
    return handleApiError(error)
  }
}
