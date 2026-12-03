import mongoose from 'mongoose'

interface MongooseCache {
  conn: typeof mongoose | null
  promise: Promise<typeof mongoose> | null
}

declare global {
  // eslint-disable-next-line no-var
  var __mongooseCache: MongooseCache | undefined
}

const cache: MongooseCache = globalThis.__mongooseCache ?? {
  conn: null,
  promise: null,
}

globalThis.__mongooseCache = cache

export class DatabaseUnavailableError extends Error {
  statusCode = 503

  constructor(message = 'Database connection unavailable') {
    super(message)
    this.name = 'DatabaseUnavailableError'
  }
}

/**
 * Lazily connects to MongoDB and caches the connection across Next.js reloads.
 */
export async function connectDatabase(): Promise<typeof mongoose> {
  if (cache.conn && mongoose.connection.readyState === 1) {
    return cache.conn
  }

  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/coderun'

  if (!cache.promise) {
    cache.promise = mongoose
      .connect(mongoUri, {
        serverSelectionTimeoutMS: 3000,
      })
      .then((instance) => {
        cache.conn = instance
        return instance
      })
      .catch((error) => {
        cache.promise = null
        cache.conn = null
        throw new DatabaseUnavailableError(
          `Database unavailable: ${error instanceof Error ? error.message : 'connection failed'}`
        )
      })
  }

  return cache.promise
}
