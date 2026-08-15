import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware";
import roleMiddleware from "../middlewares/roleMiddleware";
import taskController from "../controllers/task.controller";

const taskRouter = Router();

/**
 * @description create task (only admin)
 * @route POST /api/tasks
 * @access private
 */
taskRouter.post('/', authMiddleware, roleMiddleware('admin'), taskController.createTask);

/**
 * @description get all tasks
 * @route GET /api/tasks
 * @access private
 */
taskRouter.get('/', authMiddleware, roleMiddleware("admin"), taskController.getTasks);

/**
 * @description get user tasks (only user)
 * @route GET /api/tasks/user
 * @access private
 */
taskRouter.get('/user', authMiddleware, roleMiddleware("user"), taskController.getUserTasks);

/**
 * @description update task (only admin)
 * @route PATCH /api/tasks/:id
 * @access private
 */
taskRouter.patch('/:id', authMiddleware, roleMiddleware('admin'), taskController.updateTask);

/**
 * @description update task status
 * @route PATCH /api/tasks/:id/status
 * @access private
 */
taskRouter.patch('/:id/status', authMiddleware, roleMiddleware('admin'), taskController.updateTaskStatus);

/**
 * @description update checkList isCompleted status
 * @route PATCH /api/tasks/:id/checklist/:checklistId
 * @access private
 */
taskRouter.patch('/:id/checklist/:checklistId', authMiddleware, roleMiddleware('user'), taskController.updateCheckListItem);

/**
 * @description delete task (only admin)
 * @route DELETE /api/tasks/:id
 * @access private
 */
taskRouter.delete('/:id', authMiddleware, roleMiddleware('admin'), taskController.deleteTask);

/**
 * @description get task by id (both for user and admin)
 * @route GET /api/tasks/:id
 * @access private
 */
taskRouter.get('/:id', authMiddleware, roleMiddleware('user', 'admin'), taskController.getTaskById);

export default taskRouter;