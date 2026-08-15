import { CheckCircle2, Clock, AlertCircle, ListTodo, BarChart3 } from 'lucide-react';
import type { CompleteTaskData } from '../types/TaskType';
import PriorityChart from './charts/TaskPriorityChart';
import TaskStatusChart from './charts/TaskStatusChart';

const StatsSection = ({ statsTasks }: { statsTasks: CompleteTaskData }) => {
    const stats = [
        { label: 'Total Tasks', value: statsTasks?.total || 0, icon: <ListTodo size={20} />, color: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20' },
        { label: 'Completed', value: statsTasks?.tasksStatus?.completed || 0, icon: <CheckCircle2 size={20} />, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
        { label: 'In Progress', value: statsTasks?.tasksStatus?.inProgress || 0, icon: <Clock size={20} />, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
        { label: 'Pending', value: statsTasks?.tasksStatus?.pending || 0, icon: <BarChart3 size={20} />, color: 'text-slate-400', bg: 'bg-slate-500/10', border: 'border-slate-500/20' },
        { label: 'Overdue', value: statsTasks?.overdueTasks || 0, icon: <AlertCircle size={20} />, color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/20' },
    ];

    return (
        <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className={`group relative overflow-hidden bg-linear-to-br from-slate-900/80 to-slate-900/40 
                        border ${stat.border} rounded-xl backdrop-blur-sm 
                        hover:shadow-lg hover:shadow-${stat.color.split('-')[1]}-500/10 
                        hover:border-white/20 transition-all duration-300`}
                    >
                        <div className="p-5">
                            <div className="flex items-start justify-between">
                                <div className={`${stat.bg} ${stat.color} p-2.5 rounded-xl`}>
                                    {stat.icon}
                                </div>
                                <div className="text-right">
                                    <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold">
                                        {stat.label}
                                    </p>
                                    <h4 className="text-3xl font-bold mt-1 text-slate-50">
                                        {stat.value}
                                    </h4>
                                </div>
                            </div>

                            {/* Progress bar for visual representation */}
                            {statsTasks?.total && stat.value > 0 && (
                                <div className="mt-4">
                                    <div className="h-1 bg-slate-700/50 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full ${stat.color.replace('text', 'bg')} rounded-full transition-all duration-500`}
                                            style={{ width: `${(stat.value / statsTasks.total) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Decorative gradient */}
                        <div className={`absolute inset-0 bg-linear-to-br ${stat.color.replace('text', 'from')}/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Priority Chart Card */}
                <div className="bg-linear-to-br from-slate-900/80 to-slate-900/40 border border-white/10 rounded-xl backdrop-blur-sm p-6 hover:border-white/20 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-slate-200 font-semibold text-lg">Task Priority Distribution</h3>
                        <div className="h-px flex-1 mx-4 bg-linear-to-r from-transparent via-slate-600 to-transparent" />
                        <BarChart3 size={18} className="text-slate-400" />
                    </div>
                    <div className="min-h-75">
                        <PriorityChart tasks={statsTasks?.tasksPriority} />
                    </div>
                </div>

                {/* Status Chart Card */}
                <div className="bg-linear-to-br from-slate-900/80 to-slate-900/40 border border-white/10 rounded-xl backdrop-blur-sm p-6 hover:border-white/20 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-slate-200 font-semibold text-lg">Task Status Overview</h3>
                        <div className="h-px flex-1 mx-4 bg-linear-to-r from-transparent via-slate-600 to-transparent" />
                        <CheckCircle2 size={18} className="text-slate-400" />
                    </div>
                    <div className="min-h-75">
                        <TaskStatusChart tasks={statsTasks?.tasksStatus} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatsSection;