import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { ErrorHandler } from "../utils/errorHandler";
import Task from "../models/task.model";
import { calculateProgress } from "../services/calculateProgress";

/**
 * @description Create task
 * @route POST /api/tasks
 * @access private
 */
const createTask = asyncHandler(async (req: Request, res: Response) => {
    const { title, description, assignedTo, priority, attachments, checkList, dueDate } = req.body;

    if (!title || !description || !priority || !dueDate || !assignedTo) {
        throw new ErrorHandler('All fields are required', 400);
    }

    if (checkList && !Array.isArray(checkList)) {
        throw new ErrorHandler('Checklist must be an array', 400);
    }

    const progress = await calculateProgress(checkList);

    const task = await Task.create({
        title,
        description,
        assignedTo,
        priority,
        dueDate,
        attachments,
        checkList,
        userId: req.user?.id as string,
        progress,
    })

    res.status(201).json({
        success: true,
        message: 'Task created successfully',
        task
    });
});

/**
 * @description Get all tasks
 * @route GET /api/tasks
 * @access private
 */
const getTasks = asyncHandler(async (req: Request, res: Response) => {
    const { status, priority, search, page: pageNum = 1, limit: limitNum = 10 } = req.query;

    const query: any = {};

    if (status) {
        query.status = status;
    }

    if (priority) {
        query.priority = priority;
    }

    if (search) {
        query.$or = [
            { title: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } }
        ];
    }

    const [tasks, total, tasksStatus, tasksPriority, overdueTasks] = await Promise.all([
        Task.find(query).populate([
            { path: "userId", select: "name email" },
            { path: "assignedTo", select: "name email profilePicture" }
        ])
            .skip((Number(pageNum) - 1) * Number(limitNum))
            .limit(Number(limitNum))
            .sort({ createdAt: -1 }),
        Task.countDocuments(query),
        { pending: await Task.find({ status: 'Pending' }).countDocuments(), completed: await Task.find({ status: 'Completed' }).countDocuments(), inProgress: await Task.find({ status: 'In-Progress' }).countDocuments() },
        { high: await Task.find({ priority: 'High' }).countDocuments(), medium: await Task.find({ priority: 'Medium' }).countDocuments(), low: await Task.find({ priority: 'Low' }).countDocuments() },
        await Task.find({ dueDate: { $lt: new Date() }, status: { $ne: 'Completed' } }).countDocuments()
    ]);

    if (!tasks) {
        throw new ErrorHandler('Tasks not found', 404);
    }

    res.status(200).json({
        success: true,
        currentPage: Number(pageNum),
        limit: Number(limitNum),
        total,
        tasksStatus,
        tasksPriority,
        overdueTasks,
        tasks,
    });
});

/**
 * @description Get user tasks
 * @route GET /api/tasks/user
 * @access private
 */
const getUserTasks = asyncHandler(async (req: Request, res: Response) => {
    const userId = req.user?.id as string;
    const { status, priority, page = 1, limit = 10 } = req.query;

    const query: any = {};
    query.assignedTo = userId;

    if (status) {
        query.status = status;
    }

    if (priority) {
        query.priority = priority;
    }

    const [tasks, total, tasksStatus, tasksPriority, overdueTasks] = await Promise.all([
        Task.find(query).populate([
            { path: "userId", select: "name email" },
            { path: "assignedTo", select: "name email profilePicture" }
        ])
            .skip((Number(page) - 1) * Number(limit))
            .limit(Number(limit))
            .sort({ createdAt: -1 }),
        Task.countDocuments(query),
        { pending: await Task.find({ ...query, status: 'Pending' }).countDocuments(), completed: await Task.find({ ...query, status: 'Completed' }).countDocuments(), inProgress: await Task.find({ ...query, status: 'In-Progress' }).countDocuments() },
        { high: await Task.find({ ...query, priority: 'High' }).countDocuments(), medium: await Task.find({ ...query, priority: 'Medium' }).countDocuments(), low: await Task.find({ ...query, priority: 'Low' }).countDocuments() },
        await Task.find({ ...query, dueDate: { $lt: new Date() } }).countDocuments()
    ]);

    res.status(200).json({
        success: true,
        currentPage: Number(page),
        limit: Number(limit),
        total,
        tasksStatus,
        tasksPriority,
        overdueTasks,
        tasks
    });
});

/**
 * @description Update Task (only Admin can update)
 * @route PATCH /api/tasks/:id
 * @access private
 */
const updateTask = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { title, description, assignedTo, priority, status, dueDate, attachments, checkList } = req.body;

    const progress = await calculateProgress(checkList);

    const task = await Task.findByIdAndUpdate(id, {
        title,
        description,
        assignedTo,
        priority,
        status,
        dueDate,
        attachments,
        checkList,
        userId: req.user?.id as string,
        progress
    }, {
        returnDocument: 'after',
        runValidators: true
    });

    if (!task) {
        throw new ErrorHandler('Task not found', 404);
    }

    res.status(200).json({
        success: true,
        message: 'Task updated successfully',
        task
    });
});

/**
 * @description Update Task status
 * @route PATCH /api/tasks/:id/status
 * @access private
 */
const updateTaskStatus = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { status } = req.body;

    const task = await Task.findByIdAndUpdate(id, {
        status,
    }, {
        returnDocument: 'after',
        runValidators: true
    });

    if (!task) {
        throw new ErrorHandler('Task not found', 404);
    }

    res.status(200).json({
        success: true,
        message: 'Task status updated successfully',
        task
    });
});

/**
 * @description Add attachment to task
 * @route PATCH /api/tasks/:id/attachment
 * @access private
 */
const addAttachment = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { attachments } = req.body;

    const task = await Task.findByIdAndUpdate(id, {
        attachments
    }, {
        returnDocument: 'after',
        runValidators: true
    });

    if (!task) {
        throw new ErrorHandler('Task not found', 404);
    }

    res.status(200).json({
        success: true,
        message: 'Attachment added successfully',
        task
    });
});

/**
 * @description Update checkList isCompleted status
 * @route PATCH /api/tasks/:id/checklist/:checklistId
 * @access private
 */
const updateCheckListItem = asyncHandler(async (req: Request, res: Response) => {
    const { id, checklistId } = req.params;
    const { isCompleted } = req.body;

    if (typeof isCompleted !== "boolean") {
        throw new ErrorHandler("isCompleted must be true or false", 400);
    }

    const task = await Task.findById(id);

    if (!task) {
        throw new ErrorHandler('Task not found', 404);
    }

    const checkListItem = task.checkList.find((item) => item._id.toString() === checklistId);

    if (!checkListItem) {
        throw new ErrorHandler('CheckList item not found', 404);
    }
    // update checkList item isCompleted status
    checkListItem.isCompleted = isCompleted;

    // update progress
    const progress = await calculateProgress(task.checkList);
    task.progress = progress;

    // update status
    if (progress === 100) {
        task.status = 'Completed';
    } else if (progress > 0) {
        task.status = 'In-Progress';
    } else {
        task.status = 'Pending';
    }
    
    // save task
    await task.save();

    res.status(200).json({
        success: true,
        message: 'CheckList item updated successfully',
        task
    });
});

/**
 * @description Delete task (only admin)
 * @route DELETE /api/tasks/:id
 * @access private
 */
const deleteTask = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
        throw new ErrorHandler('Task not found', 404);
    }

    res.status(200).json({
        success: true,
        message: 'Task deleted successfully'
    });
});

/**
 * @description Get task by id
 * @route GET /api/tasks/:id
 * @access private
 */
const getTaskById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const task = await Task.findById(id).populate([
        { path: "userId", select: "name email" },
        { path: "assignedTo", select: "name email" }
    ]);

    if (!task) {
        throw new ErrorHandler('Task not found', 404);
    }

    res.status(200).json({
        success: true,
        task
    });
});

const taskController = {
    createTask,
    getTasks,
    getUserTasks,
    updateTask,
    updateTaskStatus,
    deleteTask,
    getTaskById,
    updateCheckListItem
}

export default taskController;