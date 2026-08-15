import { NavLink } from 'react-router-dom';
import { Calendar, Clock, AlertCircle, CheckCircle2, Circle, ArrowRight } from 'lucide-react';
import type { Task } from '../types/TaskType';
import { useAuth } from '../context/AuthContext';

const RecentTask = ({ tasks }: { tasks: Task[] }) => {
    const { user } = useAuth();
    const userRole = user?.role === 'admin' ? '/admin/manage-tasks' : '/user/manage-task';
    const recentTasks = tasks?.slice(0, 5) || [];

    const getPriorityConfig = (priority: string) => {
        switch (priority?.toLowerCase()) {
            case 'high':
                return { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/20', icon: <Circle className='w-3 h-3 bg-rose-500 rounded-full' />, label: 'High' };
            case 'medium':
                return { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', icon: <Circle className='w-3 h-3 bg-amber-500 rounded-full' />, label: 'Medium' };
            case 'low':
                return { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', icon: <Circle className='w-3 h-3 bg-emerald-500 rounded-full' />, label: 'Low' };
            default:
                return { bg: 'bg-slate-500/10', text: 'text-slate-400', border: 'border-slate-500/20', icon: <Circle className='w-3 h-3 bg-slate-500 rounded-full' />, label: priority || 'No Priority' };
        }
    };

    const getStatusConfig = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'completed':
                return { icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10', label: 'Completed' };
            case 'in-progress':
            case 'inprogress':
                return { icon: Clock, color: 'text-amber-400', bg: 'bg-amber-500/10', label: 'In Progress' };
            case 'pending':
                return { icon: Circle, color: 'text-slate-400', bg: 'bg-slate-500/10', label: 'Pending' };
            case 'overdue':
                return { icon: AlertCircle, color: 'text-rose-400', bg: 'bg-rose-500/10', label: 'Overdue' };
            default:
                return { icon: Circle, color: 'text-slate-400', bg: 'bg-slate-500/10', label: status || 'Unknown' };
        }
    };

    const formatDate = (date: string) => {
        if (!date) return 'No date';
        const taskDate = new Date(date);
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (taskDate >= today) return 'Today';
        if (taskDate >= yesterday) return 'Yesterday';
        return taskDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    return (
        <div className="w-full mt-6">
            <div className="bg-linear-to-br from-slate-900/90 to-slate-900/50 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden shadow-xl">
                {/* Header */}
                <div className="flex items-center justify-between p-5 border-b border-white/10 bg-white/5">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-500/10 rounded-lg">
                            <Clock size={18} className="text-indigo-400" />
                        </div>
                        <div>
                            <h3 className="text-slate-100 font-semibold text-lg">Recent Tasks</h3>
                            <p className="text-slate-400 text-xs">Your latest {recentTasks.length} activities</p>
                        </div>
                    </div>
                    <NavLink
                        to={userRole}
                        className="group flex items-center gap-2 px-3 py-1.5 text-sm text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 rounded-lg transition-all duration-200"
                    >
                        <span>View All</span>
                        <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </NavLink>
                </div>

                {/* Tasks List */}
                <div className="divide-y divide-white/5 max-h-125 overflow-y-auto custom-scrollbar">
                    {recentTasks.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 mx-auto mb-4 bg-slate-800/50 rounded-full flex items-center justify-center">
                                <CheckCircle2 size={24} className="text-slate-600" />
                            </div>
                            <p className="text-slate-400 font-medium">No tasks yet</p>
                            <p className="text-slate-500 text-sm mt-1">Create your first task to get started</p>
                        </div>
                    ) : (
                        recentTasks.map((task, index) => {
                            const priorityConfig = getPriorityConfig(task.priority);
                            const statusConfig = getStatusConfig(task.status);
                            const StatusIcon = statusConfig.icon;
                            const isOverdue = task.status?.toLowerCase() === 'overdue';

                            return (
                                <div
                                    key={index}
                                    className="group relative p-4 hover:bg-white/5 transition-all duration-300 cursor-pointer"
                                >
                                    <div className="flex items-start gap-4">
                                        {/* Status Icon */}
                                        <div className={`p-2 rounded-lg ${statusConfig.bg} transition-all duration-200 group-hover:scale-110`}>
                                            <StatusIcon size={16} className={statusConfig.color} />
                                        </div>

                                        {/* Task Content */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-3 mb-2">
                                                <h4 className={`text-slate-100 font-medium group-hover:text-indigo-400 transition-colors ${task.status?.toLowerCase() === 'completed' ? 'line-through text-slate-500' : ''
                                                    }`}>
                                                    {task.title}
                                                </h4>

                                                {/* Priority Badge */}
                                                <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${priorityConfig.bg} ${priorityConfig.text} border ${priorityConfig.border} shrink-0`}>
                                                    <span>{priorityConfig.icon}</span>
                                                    <span>{priorityConfig.label}</span>
                                                </div>
                                            </div>

                                            {/* Meta Information Row */}
                                            <div className="flex flex-wrap items-center gap-3 text-xs">
                                                {/* Status Badge */}
                                                <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md ${statusConfig.bg} ${statusConfig.color}`}>
                                                    <StatusIcon size={12} />
                                                    <span className="capitalize">{statusConfig.label}</span>
                                                </div>

                                                {/* Date */}
                                                {task.createdAt && (
                                                    <div className={`flex items-center gap-1.5 ${isOverdue ? 'text-rose-400' : 'text-slate-400'}`}>
                                                        <Calendar size={12} />
                                                        <span>{formatDate(task.createdAt)}</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
};

export default RecentTask;