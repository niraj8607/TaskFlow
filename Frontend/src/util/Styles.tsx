import { CheckCircle2, Clock, Circle } from 'lucide-react';
import type { Task } from '../types/TaskType';

// Priority styles for task cards
export const getPriorityStyles = (priority: Task['priority']) => {
    switch (priority) {
        case 'High':
            return {
                border: 'border-indigo-500/30',
                bg: 'bg-indigo-500/10',
                text: 'text-indigo-300',
                indicator: 'bg-indigo-500'
            };
        case 'Medium':
            return {
                border: 'border-indigo-400/30',
                bg: 'bg-indigo-400/10',
                text: 'text-indigo-200',
                indicator: 'bg-indigo-400'
            };
        case 'Low':
            return {
                border: 'border-indigo-300/30',
                bg: 'bg-indigo-300/10',
                text: 'text-indigo-100',
                indicator: 'bg-indigo-300'
            };
        default:
            return {
                border: 'border-slate-500/30',
                bg: 'bg-slate-500/10',
                text: 'text-slate-300',
                indicator: 'bg-slate-500'
            };
    }
};

// Status icon for task cards
export const getStatusIcon = (status: Task['status']) => {
    switch (status) {
        case 'Completed':
            return <CheckCircle2 size={16} className="text-emerald-400" />;
        case 'In-Progress':
            return <Clock size={16} className="text-amber-400" />;
        case 'Pending':
            return <Circle size={16} className="text-slate-400" />;
        default:
            return <Circle size={16} className="text-slate-400" />;
    }
};

// Status styles for task cards
export const getStatusStyles = (status: Task['status']) => {
    switch (status) {
        case 'Completed':
            return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
        case 'In-Progress':
            return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
        case 'Pending':
            return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
        default:
            return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
};

// Date format
export const formatDate = (date: string) => {
    if (!date) return 'No date';
    const taskDate = new Date(date);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (taskDate.toDateString() === today.toDateString()) return 'Today';
    if (taskDate.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    return taskDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

// OverDue task 
export const isOverdue = (dueDate: string, status: Task['status']) => {
    if (status === 'Completed') return false;
    return new Date(dueDate) < new Date();
};
