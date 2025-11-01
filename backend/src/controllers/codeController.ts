import { Request, Response } from 'express'
import { CodeExecutor } from '../services/codeExecutor'
import { asyncHandler } from '../middleware/errorHandler'

/**
 * @swagger
 * /api/run:
 *   post:
 *     summary: Execute code
 *     description: Execute Python or JavaScript code and return the output
 *     tags: [Code Execution]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - code
 *               - language
 *             properties:
 *               code:
 *                 type: string
 *                 description: The code to execute
 *                 maxLength: 50000
 *               language:
 *                 type: string
 *                 enum: [python, javascript]
 *                 description: Programming language
 *     responses:
 *       200:
 *         description: Code executed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 output:
 *                   type: string
 *                 error:
 *                   type: string
 *                 executionTime:
 *                   type: number
 *       400:
 *         description: Invalid request
 *       429:
 *         description: Rate limit exceeded
 */
export const executeCode = asyncHandler(async (req: Request, res: Response) => {
  const { code, language } = req.body
  
  console.log(`Executing ${language} code (${code.length} characters)`)
  
  const result = await CodeExecutor.executeCode(code, language)
  
  console.log(`Execution completed in ${result.executionTime}ms, success: ${result.success}`)
  
  res.status(200).json(result)
})