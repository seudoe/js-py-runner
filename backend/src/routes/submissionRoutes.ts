import { Router } from 'express'
import {
  saveSubmission,
  getSubmissions,
  getSubmissionById,
  deleteSubmission,
} from '../controllers/submissionController'
import {
  validateSaveSubmission,
  validateSubmissionId,
} from '../middleware/validation'

const router = Router()

/**
 * @swagger
 * tags:
 *   name: Submissions
 *   description: Code submission management endpoints
 */

router.post('/save', validateSaveSubmission, saveSubmission)
router.get('/submissions', getSubmissions)
router.get('/submissions/:id', validateSubmissionId, getSubmissionById)
router.delete('/submissions/:id', validateSubmissionId, deleteSubmission)

export default router