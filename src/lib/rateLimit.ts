import { NextRequest, NextResponse } from 'next/server'

interface RateLimitEntry {
  count: number
  resetAt: number
}

declare global {
  // eslint-disable-next-line no-var
  var __rateLimitStore: Map<string, RateLimitEntry> | undefined
}

const store: Map<string, RateLimitEntry> = globalThis.__rateLimitStore ?? new Map()
globalThis.__rateLimitStore = store

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown'
  }
  return request.headers.get('x-real-ip') || 'local'
}

/**
 * Enforces an in-memory per-IP rate limit and returns a 429 response when exceeded.
 */
export function checkRateLimit(request: NextRequest): NextResponse | null {
  const windowMs = Number.parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10) || 900000
  const maxRequests = Number.parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10) || 100
  const now = Date.now()

  // Opportunistically prune expired entries to keep memory bounded
  if (store.size > 1000) {
    store.forEach((entry, key) => {
      if (entry.resetAt <= now) {
        store.delete(key)
      }
    })
  }

  const ip = getClientIp(request)
  const existing = store.get(ip)

  if (!existing || existing.resetAt <= now) {
    store.set(ip, { count: 1, resetAt: now + windowMs })
    return null
  }

  if (existing.count >= maxRequests) {
    return NextResponse.json(
      {
        success: false,
        message: 'Too many requests from this IP, please try again later.',
      },
      { status: 429 }
    )
  }

  existing.count += 1
  return null
}
