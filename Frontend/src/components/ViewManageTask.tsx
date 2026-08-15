import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Loader from "./Loader";
import { CheckSquare, Paperclip, ExternalLink, Calendar, Users, Clock, Flag } from 'lucide-react';
import { useGetTaskByIdMutation, useUpdateTaskCheckListStatusMutation } from "../features/tasks/TaskApi";
import { formatDate, getPriorityStyles, getStatusStyles, isOverdue } from "../util/Styles";
import type { assignedTo, Task } from "../types/TaskType";

function ViewManageTask() {
    const { id } = useParams();
    const [getTaskById, { data, isLoading }] = useGetTaskByIdMutation();
    const [updateTask, { data: updatedData }] = useUpdateTaskCheckListStatusMutation();
    const [task, setTask] = useState<Task | null>(null);

    useEffect(() => {
        if (id) {
            getTaskById(id);
        }
    }, [id]);

    useEffect(() => {
        if (data?.task) {
            setTask(data.task);
        }
    }, [data]);

    useEffect(() => {
        if (updatedData?.task) {
            setTask(updatedData.task);
        }
    }, [updatedData]);

    if (isLoading) return <Loader />;
    if (data === undefined) return null;

    async function handleToggle(check: { _id: string, title: string, isCompleted: boolean }) {
        updateTask({ id: id!, taskId: check._id, isCompleted: !check.isCompleted });
    }

    return (
        <div className="max-w-6xl mx-auto p-6 space-y-6">
            {/* Header Section */}
            <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                            <h1 className="text-2xl md:text-3xl font-bold text-slate-100">
                                {task?.title}
                            </h1>
                            <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${getPriorityStyles(task?.priority!).border} ${getPriorityStyles(task?.priority!).bg} ${getPriorityStyles(task?.priority!).text}`}>
                                {task?.priority} Priority
                            </span>
                        </div>
                        <p className="text-slate-400 leading-relaxed">
                            {task?.description}
                        </p>
                    </div>

                    {/* Progress Ring */}
                    <div className="flex items-center gap-4">
                        <div className="relative w-20 h-20">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="40"
                                    cy="40"
                                    r="34"
                                    stroke="currentColor"
                                    strokeWidth="6"
                                    fill="transparent"
                                    className="text-slate-800"
                                />
                                <circle
                                    cx="40"
                                    cy="40"
                                    r="34"
                                    stroke="currentColor"
                                    strokeWidth="6"
                                    fill="transparent"
                                    strokeDasharray={213.6}
                                    strokeDashoffset={213.6 - (213.6 * (task?.progress || 0)) / 100}
                                    className="text-indigo-500 transition-all duration-700"
                                />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-lg font-bold text-slate-100">
                                    {task?.progress || 0}%
                                </span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-slate-400">Completion</p>
                            <p className="text-sm font-semibold text-slate-300">
                                {task?.status}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Status Bar */}
                <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-white/10">
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                        <Clock size={14} />
                        <span>Created: {formatDate(task?.createdAt!)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <Calendar size={14} className="text-slate-400" />
                        <span className={isOverdue(task?.dueDate!, task?.status!) ? 'text-rose-400 font-medium' : 'text-slate-400'}>
                            Due: {formatDate(task?.dueDate!)}
                            {isOverdue(task?.dueDate!, task?.status!) && ' (Overdue)'}
                        </span>
                    </div>
                    <div className={`flex items-center gap-2 text-sm px-2 py-1 rounded-lg ${getStatusStyles(task?.status!)}`}>
                        <span className="text-xs font-medium">{task?.status!}</span>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Checklist Section */}
                    {task?.checkList && task?.checkList.length > 0 && (
                        <section className="bg-slate-900/30 border border-white/10 rounded-2xl overflow-hidden">
                            <div className="flex items-center gap-2 p-5 border-b border-white/10 bg-slate-900/50">
                                <CheckSquare size={18} className="text-indigo-400" />
                                <h2 className="font-semibold text-slate-100">Checklist</h2>
                                <span className="text-xs text-slate-400 ml-auto">
                                    {task?.checkList?.filter((c: any) => c.isCompleted).length}/{task?.checkList?.length} completed
                                </span>
                            </div>
                            <div className="divide-y divide-white/5">
                                {task?.checkList?.map((check, index) => (
                                    <label
                                        key={index}
                                        className="flex items-center gap-3 p-4 hover:bg-white/5 transition-colors cursor-pointer"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={check.isCompleted}
                                            onChange={() => handleToggle(check)}
                                            className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-indigo-500 focus:ring-indigo-500/50"
                                        />
                                        <span className={`text-sm flex-1 ${check.isCompleted ? 'text-slate-500 line-through' : 'text-slate-300'}`}>
                                            {check.title}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Attachments Section */}
                    {task?.attachments && task?.attachments.length > 0 && (
                        <section className="space-y-3">
                            <div className="flex items-center gap-2">
                                <Paperclip size={16} className="text-slate-400" />
                                <h2 className="font-semibold text-slate-100">Attachments</h2>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {task?.attachments?.map((attach: string, index: number) => (
                                    <a
                                        key={index}
                                        href={attach}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between p-3 rounded-xl bg-slate-900/30 border border-white/10 hover:bg-slate-800/50 hover:border-indigo-500/30 transition-all group"
                                    >
                                        <span className="text-sm text-slate-400 truncate flex-1">
                                            {attach.split('/').pop() || attach}
                                        </span>
                                        <ExternalLink size={14} className="text-slate-500 group-hover:text-indigo-400 ml-2 shrink-0" />
                                    </a>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Right Column - Metadata */}
                <div className="space-y-6">
                    {/* Assignment Card */}
                    <div className="bg-slate-900/30 border border-white/10 rounded-2xl p-5">
                        <div className="flex items-center gap-2 mb-4">
                            <Users size={16} className="text-indigo-400" />
                            <h3 className="font-semibold text-slate-100">Assigned Team</h3>
                        </div>

                        {task?.assignedTo && task?.assignedTo.length > 0 ? (
                            <div className="space-y-3">
                                <div className="flex flex-wrap gap-2">
                                    {task?.assignedTo?.map((user: assignedTo, index: number) => (
                                        <div key={user._id || index} className="group relative">
                                            <div className="w-10 h-10 rounded-full bg-linear-to-br from-indigo-500/20 to-indigo-500/10 border border-indigo-500/30 flex items-center justify-center">
                                                {user.profilePicture && (
                                                    <img
                                                        src={user.profilePicture}
                                                        alt={user.name}
                                                        className="w-5 h-5 rounded-full object-cover"
                                                    />
                                                )}
                                            </div>
                                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-800 text-xs text-slate-300 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                                                {user.name}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="text-sm text-slate-400">
                                    {task?.assignedTo?.length} {task?.assignedTo?.length === 1 ? 'member' : 'members'} assigned
                                </div>
                            </div>
                        ) : (
                            <p className="text-sm text-slate-500">No team members assigned</p>
                        )}
                    </div>

                    {/* Quick Info Card */}
                    <div className="bg-slate-900/30 border border-white/10 rounded-2xl p-5">
                        <div className="flex items-center gap-2 mb-4">
                            <Flag size={16} className="text-indigo-400" />
                            <h3 className="font-semibold text-slate-100">Quick Info</h3>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-400">Task ID</span>
                                <span className="text-slate-300 font-mono text-xs">{task?._id}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-400">Last Updated</span>
                                <span className="text-slate-300">{formatDate(task?.updatedAt!)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-400">Created By</span>
                                <span className="text-slate-300">{task?.userId?.name}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ViewManageTask;