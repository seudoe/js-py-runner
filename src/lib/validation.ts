import Joi from 'joi'

export const codeExecutionSchema = Joi.object({
  code: Joi.string().required().max(50000).messages({
    'string.empty': 'Code is required',
    'any.required': 'Code is required',
    'string.max': 'Code cannot exceed 50,000 characters',
  }),
  language: Joi.string().valid('python', 'javascript').required().messages({
    'any.only': 'Language must be either python or javascript',
    'any.required': 'Language is required',
  }),
})

export const saveSubmissionSchema = Joi.object({
  code: Joi.string().required().max(50000),
  language: Joi.string().valid('python', 'javascript').required(),
  output: Joi.string().max(10000).allow(''),
  error: Joi.string().max(5000).allow(''),
  executionTime: Joi.number().min(0).required(),
  user: Joi.string().max(100).default('anonymous'),
})

export const submissionIdSchema = Joi.object({
  id: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).required().messages({
    'string.pattern.base': 'Invalid submission ID format',
  }),
})

export interface ValidationResult<T> {
  value?: T
  errorResponse?: Response
}

/**
 * Validates data against a Joi schema and builds a uniform 400 JSON response on failure.
 */
export function validatePayload<T>(
  schema: Joi.ObjectSchema,
  data: unknown,
  invalidMessage = 'Validation error'
): ValidationResult<T> {
  const { error, value } = schema.validate(data)

  if (error) {
    return {
      errorResponse: Response.json(
        {
          success: false,
          message: invalidMessage,
          details: error.details.map((detail) => detail.message),
        },
        { status: 400 }
      ),
    }
  }

  return { value: value as T }
}
