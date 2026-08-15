import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import User from '../models/auth.model';
import { ErrorHandler } from '../utils/errorHandler';
import Task from '../models/task.model';

/**
 * @route GET /api/users
 * @description Get all users
 * @access private (Admin only)
 */
const getUsers = asyncHandler(async (_req: Request, res: Response) => {
    const usersWithCounts = await User.aggregate([
        {
            $lookup: {
                from: 'tasks',
                localField: '_id',
                foreignField: 'assignedTo',
                as: 'tasks'
            }
        },
        {
            $addFields: {
                taskCount: { $size: '$tasks' },
                completedTasks: { $size: { $filter: { input: '$tasks', as: 'task', cond: { $eq: ['$$task.status', 'Completed'] } } } },
                pendingTasks: { $size: { $filter: { input: '$tasks', as: 'task', cond: { $eq: ['$$task.status', 'Pending'] } } } },
                inProgressTasks: { $size: { $filter: { input: '$tasks', as: 'task', cond: { $eq: ['$$task.status', 'In-Progress'] } } } }
            }
        },
        {
            $project: {
                accesstoken: 0,
                password: 0,
                otp: 0,
                otpExpire: 0,
                tasks: 0
            }
        }
    ])
    res.status(200).json({
        success: true,
        message: 'Users fetched successfully',
        usersWithCounts
    });
})

/**
 * @route DELETE /api/users/:id
 * @description Delete a user
 * @access private (Admin only)
 */
const deleteUser = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    if (!id) {
        return new ErrorHandler('User ID is required', 400);
    }

    const user = await User.findOneAndDelete({ _id: id, role: 'user' });

    if (!user) {
        return new ErrorHandler('User not found or not a regular user', 404);
    }

    res.status(200).json({
        success: true,
        message: 'User deleted successfully'
    });
})

const userController = {
    getUsers,
    deleteUser
};

export default userController;
