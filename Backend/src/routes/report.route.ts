import { Router } from 'express';
import reportController from '../controllers/report.controller';
import authMiddleware from '../middlewares/auth.middleware';
import roleMiddleware from '../middlewares/roleMiddleware';

const reportRouter = Router();

/**
 * @desc Get report
 * @route GET /api/report
 * @access private
 */
reportRouter.get("/", authMiddleware, roleMiddleware("admin"), reportController.getReport);

/**
 * @desc Get user report
 * @route GET /api/report/all
 * @access private
 */
reportRouter.get("/user", authMiddleware, roleMiddleware("admin"), reportController.getUserReport);

export default reportRouter;