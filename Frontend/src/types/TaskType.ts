// Task type interface
export interface Task {
    _id: string;
    assignedTo: assignedTo[];
    attachments: [string];
    checkList: { _id: string; title: string; isCompleted: boolean }[];
    createdAt: string;
    title: string;
    description: string;
    status: 'Pending' | 'In-Progress' | 'Completed';
    priority: 'Low' | 'Medium' | 'High';
    dueDate: string;
    updatedAt: string;
    progress: number;
    userId: { _id: string; name: string; email: string };
}

export interface assignedTo {
    _id: string;
    name: string;
    email: string;
    profilePicture: string;
}

// Task form data interface
export interface TaskFormData {
    title: string;
    description: string;
    priority: 'Low' | 'Medium' | 'High';
    dueDate: string;
    assignedTo: string[];
    attachments: string[];
    checkList: { title: string; isCompleted: boolean }[];
}

// dashboard stats
// 1. Tasks priority
export interface TasksPriority {
    low: number;
    medium: number;
    high: number;
}
// 2. Tasks status
export interface TasksStatus {
    pending: number;
    inProgress: number;
    completed: number;
    overdueTasks: number;
}

// complete task data
export interface CompleteTaskData {
    tasks: Task[];
    tasksPriority: TasksPriority;
    tasksStatus: TasksStatus;
    total: number;
    overdueTasks: number;
}

// user data
export interface UserData {
    _id: string;
    name: string;
    email: string;
    profilePicture: string;
    isVerified: boolean;
    taskCount: number;
    completedTasks: number;
    pendingTasks: number;
    inProgressTasks: number;
    role: 'admin' | 'user';
}