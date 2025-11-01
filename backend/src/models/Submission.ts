import mongoose, { Document, Schema } from 'mongoose'

export interface ISubmission extends Document {
  code: string
  language: 'python' | 'javascript'
  output?: string
  error?: string
  executionTime: number
  user?: string
  createdAt: Date
  updatedAt: Date
}

const submissionSchema = new Schema<ISubmission>({
  code: {
    type: String,
    required: true,
    maxlength: 50000, // Limit code size to 50KB
  },
  language: {
    type: String,
    required: true,
    enum: ['python', 'javascript'],
  },
  output: {
    type: String,
    maxlength: 10000, // Limit output size
  },
  error: {
    type: String,
    maxlength: 5000, // Limit error message size
  },
  executionTime: {
    type: Number,
    required: true,
    min: 0,
  },
  user: {
    type: String,
    default: 'anonymous',
  },
}, {
  timestamps: true,
})

// Index for better query performance
submissionSchema.index({ createdAt: -1 })
submissionSchema.index({ language: 1 })
submissionSchema.index({ user: 1 })

export const Submission = mongoose.model<ISubmission>('Submission', submissionSchema)