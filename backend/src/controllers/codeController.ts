import { Request, Response } from 'express'
import { CodeExecutor } from '../services/codeExecutor'
import { asyncHandler } from '../middleware/errorHandler'


export const executeCode = asyncHandler(async (req: Request, res: Response) => {
  const { code, language } = req.body
  
  console.log(`Executing ${language} code (${code.length} characters)`)
  
  const result = await CodeExecutor.executeCode(code, language)
  
  console.log(`Execution completed in ${result.executionTime}ms, success: ${result.success}`)
  
  res.status(200).json(result)
})