import { Router } from 'express';
import authMiddleware from '../middlewares/auth.middleware';
import roleMiddleware from '../middlewares/roleMiddleware';
import userController from '../controllers/user.controller';

const userRouter = Router();

/**
 * @route GET /api/users
 * @description Get all users
 * @access private (Admin only)
 */
userRouter.get('/', authMiddleware, roleMiddleware('admin'), userController.getUsers);

/**
 * @route DELETE /api/users/:id
 * @description Delete a user
 * @access private (Admin only)
 */
userRouter.delete('/:id', authMiddleware, roleMiddleware('admin'), userController.deleteUser);

export default userRouter;