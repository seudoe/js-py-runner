import Joi from 'joi'
import { Request, Response, NextFunction } from 'express'

const codeExecutionSchema = Joi.object({
  code: Joi.string().required().max(50000).messages({
    'string.empty': 'Code is required',
    'string.max': 'Code cannot exceed 50,000 characters',
  }),
  language: Joi.string().valid('python', 'javascript').required().messages({
    'any.only': 'Language must be either python or javascript',
    'any.required': 'Language is required',
  }),
})

const saveSubmissionSchema = Joi.object({
  code: Joi.string().required().max(50000),
  language: Joi.string().valid('python', 'javascript').required(),
  output: Joi.string().max(10000).allow(''),
  error: Joi.string().max(5000).allow(''),
  executionTime: Joi.number().min(0).required(),
  user: Joi.string().max(100).default('anonymous'),
})

const submissionIdSchema = Joi.object({
  id: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).required().messages({
    'string.pattern.base': 'Invalid submission ID format',
  }),
})

export const validateCodeExecution = (req: Request, res: Response, next: NextFunction) => {
  const { error } = codeExecutionSchema.validate(req.body)
  
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      details: error.details.map(detail => detail.message),
    })
  }
  
  next()
}

export const validateSaveSubmission = (req: Request, res: Response, next: NextFunction) => {
  const { error, value } = saveSubmissionSchema.validate(req.body)
  
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      details: error.details.map(detail => detail.message),
    })
  }
  
  req.body = value
  next()
}

export const validateSubmissionId = (req: Request, res: Response, next: NextFunction) => {
  const { error } = submissionIdSchema.validate(req.params)
  
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Invalid submission ID',
    })
  }
  
  next()
}