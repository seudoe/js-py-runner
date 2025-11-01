import { Router } from 'express'
import { executeCode } from '../controllers/codeController'
import { validateCodeExecution } from '../middleware/validation'

const router = Router()

/**
 * @swagger
 * tags:
 *   name: Code Execution
 *   description: Code execution endpoints
 */

router.post('/run', validateCodeExecution, executeCode)

export default router