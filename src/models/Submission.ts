import mongoose, { Document, Model, Schema } from 'mongoose'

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

const submissionSchema = new Schema<ISubmission>(
  {
    code: {
      type: String,
      required: true,
      maxlength: 50000,
    },
    language: {
      type: String,
      required: true,
      enum: ['python', 'javascript'],
    },
    output: {
      type: String,
      maxlength: 10000,
    },
    error: {
      type: String,
      maxlength: 5000,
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
  },
  {
    timestamps: true,
  }
)

submissionSchema.index({ createdAt: -1 })
submissionSchema.index({ language: 1 })
submissionSchema.index({ user: 1 })

export const Submission: Model<ISubmission> =
  (mongoose.models.Submission as Model<ISubmission>) ||
  mongoose.model<ISubmission>('Submission', submissionSchema)
