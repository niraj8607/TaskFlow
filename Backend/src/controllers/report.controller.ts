import { Request, Response } from 'express';
import { asyncHandler } from "../utils/asyncHandler";
import Task from '../models/task.model';
import { generateExcelReport } from '../services/excel';
import User from '../models/auth.model';
import { generateUserExcelReport } from '../services/userExcel';


/**
 * @desc Get report
 * @route GET /api/report
 * @access private
 */
const getReport = asyncHandler(async (req: Request, res: Response) => {
    const tasks = await Task.find().populate("assignedTo", "name email").lean();

    const formattedTasks = tasks.map(task => ({
        ...task,
        _id: task._id.toString(),
        assignedTo: (task.assignedTo as any[]).map(user => ({
            name: user.name,
            email: user.email
        })),
        createdAt: task.createdAt as Date,
        updatedAt: task.updatedAt as Date
    }));
    const workbook = await generateExcelReport(formattedTasks);

    res.setHeader(
        "Content-type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    )
    res.setHeader("Content-Disposition", "attachment; filename=report.xlsx")

    await workbook.xlsx.write(res)
    res.end();
})

/**
 * @desc get all user report their tasks
 * @route GET /api/report/all
 * @access private
 */
const getUserReport = asyncHandler(async (req: Request, res: Response) => {
    // const tasks = await Task.find().populate("assignedTo", "name email").lean();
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

    const workbook = await generateUserExcelReport({ users: usersWithCounts });

    res.setHeader(
        "Content-type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    )
    res.setHeader("Content-Disposition", "attachment; filename=user-report.xlsx")

    await workbook.xlsx.write(res)
    res.end();
});

const reportController = {
    getReport,
    getUserReport
}

export default reportController; 