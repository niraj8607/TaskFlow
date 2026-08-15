import { Router } from 'express';
import generateTaskController from '../controllers/ai.controller';
import authMiddleware from '../middlewares/auth.middleware';
import roleMiddleware from '../middlewares/roleMiddleware';

const aiRouter = Router();

/**
 * @route POST /api/ai/generate
 * @description Generate a task using AI
 * @access Private (Admin only)
 */
aiRouter.post("/generate", authMiddleware, roleMiddleware("admin"), generateTaskController);

export default aiRouter; 