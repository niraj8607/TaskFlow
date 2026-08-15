import mongoose from "mongoose";

// task schema type
export interface ITask {
    title: string;
    description: string;
    status: 'Pending' | 'In-Progress' | 'Completed';
    priority: 'Low' | 'Medium' | 'High';
    userId: mongoose.Types.ObjectId;
    assignedTo: mongoose.Types.ObjectId[];
    checkList: {
        _id: mongoose.Types.ObjectId;
        title: string;
        isCompleted: boolean;
    }[];
    attachments: string[];
    dueDate: Date;
    progress: number;
    createdAt?: Date;
    updatedAt?: Date;
}

// task response type
export interface ITaskResponse {
    _id: string;
    title: string;
    description: string;
    status: 'Pending' | 'In-Progress' | 'Completed';
    priority: 'Low' | 'Medium' | 'High';
    userId: string;
    assignedTo: string[];
    checkList: {
        _id: string;
        title: string;
        isCompleted: boolean;
    }[];
    attachments: string[];
    dueDate: Date;
    progress: number;
    createdAt: Date;
    updatedAt: Date;
}

// excel task type
export interface IExcelTask {
    _id: string;
    title: string;
    description: string;
    status: 'Pending' | 'In-Progress' | 'Completed';
    priority: 'Low' | 'Medium' | 'High';
    assignedTo: {
        name: string;
        email: string;
    }[];
    dueDate: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface UserExcel {
    _id: string;
    name: string;
    email: string;
    taskCount: number;
    completedTasks: number;
    inProgressTasks: number;
    pendingTasks: number;
}

// excel task type for user
export interface IUserExcelTask {
    users: UserExcel[]
}