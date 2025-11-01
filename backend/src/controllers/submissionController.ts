import { Request, Response } from 'express'
import { Submission } from '../models/Submission'
import { asyncHandler, createError } from '../middleware/errorHandler'

/**
 * @swagger
 * components:
 *   schemas:
 *     Submission:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         code:
 *           type: string
 *         language:
 *           type: string
 *           enum: [python, javascript]
 *         output:
 *           type: string
 *         error:
 *           type: string
 *         executionTime:
 *           type: number
 *         user:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/save:
 *   post:
 *     summary: Save code submission
 *     description: Save a code submission with execution results
 *     tags: [Submissions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - code
 *               - language
 *               - executionTime
 *             properties:
 *               code:
 *                 type: string
 *               language:
 *                 type: string
 *                 enum: [python, javascript]
 *               output:
 *                 type: string
 *               error:
 *                 type: string
 *               executionTime:
 *                 type: number
 *               user:
 *                 type: string
 *     responses:
 *       201:
 *         description: Submission saved successfully
 *       400:
 *         description: Invalid request
 */
export const saveSubmission = asyncHandler(async (req: Request, res: Response) => {
  const submission = new Submission(req.body)
  await submission.save()
  
  res.status(201).json({
    success: true,
    message: 'Submission saved successfully',
    data: submission,
  })
})

/**
 * @swagger
 * /api/submissions:
 *   get:
 *     summary: Get all submissions
 *     description: Retrieve a list of recent code submissions
 *     tags: [Submissions]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 20
 *         description: Number of submissions to return
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: language
 *         schema:
 *           type: string
 *           enum: [python, javascript]
 *         description: Filter by programming language
 *     responses:
 *       200:
 *         description: Submissions retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Submission'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     page:
 *                       type: integer
 *                     limit:
 *                       type: integer
 *                     total:
 *                       type: integer
 *                     pages:
 *                       type: integer
 */
export const getSubmissions = asyncHandler(async (req: Request, res: Response) => {
  const page = parseInt(req.query.page as string) || 1
  const limit = Math.min(parseInt(req.query.limit as string) || 20, 100)
  const language = req.query.language as string
  
  const filter: any = {}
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
  
  const pages = Math.ceil(total / limit)
  
  res.status(200).json({
    success: true,
    data: submissions,
    pagination: {
      page,
      limit,
      total,
      pages,
    },
  })
})

/**
 * @swagger
 * /api/submissions/{id}:
 *   get:
 *     summary: Get submission by ID
 *     description: Retrieve a specific code submission by its ID
 *     tags: [Submissions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Submission ID
 *     responses:
 *       200:
 *         description: Submission retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Submission'
 *       404:
 *         description: Submission not found
 */
export const getSubmissionById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params
  
  const submission = await Submission.findById(id).select('-__v')
  
  if (!submission) {
    throw createError('Submission not found', 404)
  }
  
  res.status(200).json({
    success: true,
    data: submission,
  })
})

/**
 * @swagger
 * /api/submissions/{id}:
 *   delete:
 *     summary: Delete submission
 *     description: Delete a code submission by its ID
 *     tags: [Submissions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Submission ID
 *     responses:
 *       200:
 *         description: Submission deleted successfully
 *       404:
 *         description: Submission not found
 */
export const deleteSubmission = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params
  
  const submission = await Submission.findByIdAndDelete(id)
  
  if (!submission) {
    throw createError('Submission not found', 404)
  }
  
  res.status(200).json({
    success: true,
    message: 'Submission deleted successfully',
  })
})