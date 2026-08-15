import type { Task } from "../types/TaskType";
import { Calendar, Clock, CheckCircle2, AlertCircle, Paperclip, Users, CheckSquare, SquarePen, Trash2, Eye } from 'lucide-react';
import { formatDate, getPriorityStyles, getStatusIcon, getStatusStyles, isOverdue } from "../util/Styles";
import { useDeleteTaskMutation } from "../features/tasks/TaskApi";
import Loader from "./Loader";
import { NavLink, useNavigate } from "react-router-dom";

function TaskCard({ tasks, role, loader }: { tasks: Task[], role: boolean, loader: boolean }) {
    const [deleteTask, { isLoading }] = useDeleteTaskMutation();
    const navigate = useNavigate();
    
    if (!tasks || tasks.length === 0) {
        return (
            <div className="text-center py-12 bg-linear-to-br from-slate-900/50 to-slate-900/30 rounded-xl border border-white/10">
                <div className="w-16 h-16 mx-auto mb-4 bg-slate-800/50 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={24} className="text-slate-600" />
                </div>
                <p className="text-slate-400">No tasks available</p>
                <p className="text-slate-500 text-sm mt-1">Create a new task to get started</p>
            </div>
        );
    }

    if (isLoading || loader) return <Loader />;

    return (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => {
                const priorityStyles = getPriorityStyles(task.priority);
                const statusStyles = getStatusStyles(task.status);
                const overdue = isOverdue(task.dueDate, task.status);
                const completedChecklist = task.checkList?.filter(item => item.isCompleted).length || 0;
                const totalChecklist = task.checkList?.length || 0;

                return (
                    <div
                        key={task._id}
                        className="group relative bg-linear-to-br from-slate-900/90 to-slate-900/70 backdrop-blur-sm rounded-xl border border-white/10 hover:border-indigo-500/30 transition-all duration-300 overflow-hidden"
                    >
                        <div className="p-5">
                            {/* Header Section */}
                            <div className="flex items-start justify-between gap-3 mb-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                                        <div className={`px-2 py-0.5 rounded-md text-xs font-medium ${priorityStyles.bg} ${priorityStyles.text} border ${priorityStyles.border}`}>
                                            {task.priority}
                                        </div>
                                        <div className={`px-2 py-0.5 rounded-md text-xs font-medium ${statusStyles} border`}>
                                            <div className="flex items-center gap-1">
                                                {getStatusIcon(task.status)}
                                                <span>{task.status}</span>
                                            </div>
                                        </div>
                                        {overdue && (
                                            <div className="flex items-center gap-1 text-rose-400 text-xs bg-rose-500/10 px-2 py-0.5 rounded-md">
                                                <AlertCircle size={12} />
                                                <span>Overdue</span>
                                            </div>
                                        )}
                                    </div>
                                    <h3 className="text-slate-100 font-semibold text-lg leading-tight mb-2 group-hover:text-indigo-400 transition-colors">
                                        {task.title}
                                    </h3>
                                    <p className="text-slate-400 text-sm line-clamp-2">
                                        {task.description || 'No description provided'}
                                    </p>
                                </div>

                                <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-200 p-1.5 cursor-pointer">
                                    {role ? (
                                        <>
                                            <SquarePen onClick={() => navigate(`/admin/edit/${task._id}`)} size={16} className="text-slate-400 cursor-pointer hover:text-indigo-500" />
                                            <Trash2 onClick={() => { deleteTask(task._id) }} size={16} className="text-slate-400 cursor-pointer hover:text-red-500" />
                                        </>
                                    ) : (
                                        <NavLink to={`/user/task/${task._id}`}>
                                            <Eye size={16} className="text-slate-400 cursor-pointer hover:text-indigo-500" />
                                        </NavLink>
                                    )}
                                </div>
                            </div>

                            {/* Meta Information Grid */}
                            <div className="grid grid-cols-2 gap-3 mb-4">
                                <div className="flex items-center gap-2 text-slate-400 text-sm">
                                    <Calendar size={14} />
                                    <span className={overdue ? 'text-rose-400' : ''}>
                                        {formatDate(task.dueDate)}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 text-slate-400 text-sm">
                                    <Clock size={14} />
                                    <span>Created {formatDate(task.createdAt)}</span>
                                </div>
                            </div>

                            {/* Progress Section */}
                            <div className="mb-4">
                                <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                                    <span>Progress</span>
                                    <span>{task.progress || 0}%</span>
                                </div>
                                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-linear-to-r from-indigo-500 to-indigo-400 rounded-full transition-all duration-500"
                                        style={{ width: `${task.progress || 0}%` }}
                                    />
                                </div>
                            </div>

                            {/* Stats Row */}
                            <div className="flex items-center justify-between pt-3 border-t border-white/10">
                                <div className="flex items-center gap-3">
                                    {totalChecklist > 0 && (
                                        <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                                            <CheckSquare size={12} />
                                            <span>{completedChecklist}/{totalChecklist}</span>
                                        </div>
                                    )}
                                    {task.attachments?.length > 0 && (
                                        <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                                            <Paperclip size={12} />
                                            <span>{task.attachments.length}</span>
                                        </div>
                                    )}
                                    {task.assignedTo?.length > 0 && (
                                        <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                                            <Users size={12} />
                                            <span>{task.assignedTo.length}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Avatar Group */}
                                {task.assignedTo?.length > 0 && (
                                    <div className="flex items-center -space-x-2">
                                        {task.assignedTo.slice(0, 3).map((user, idx) => (
                                            <div
                                                key={user._id || idx}
                                                className="w-7 h-7 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-xs text-indigo-300 font-medium"
                                                title={user.name}
                                            >
                                                {user.profilePicture && (
                                                    <img
                                                        src={user.profilePicture}
                                                        alt={user.name}
                                                        className="w-full h-full rounded-full object-cover"
                                                    />
                                                )}
                                            </div>
                                        ))}
                                        {task.assignedTo.length > 3 && (
                                            <div className="w-7 h-7 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-xs text-slate-400">
                                                +{task.assignedTo.length - 3}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default TaskCard;