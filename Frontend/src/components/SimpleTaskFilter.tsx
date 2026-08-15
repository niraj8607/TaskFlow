import { LayoutGrid, CheckCircle2, Circle, Clock, Download, FileText, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useLazyDownloadReportQuery } from '../features/tasks/TaskApi';

const SimpleTaskFilter = ({ role, activeFilter, onFilterChange, taskCounts }: {
    role: "admin" | "user";
    activeFilter: string;
    onFilterChange: (filter: string) => void;
    taskCounts?: { all: number; pending: number; completed: number; inProgress: number };
}) => {
    const [triggerDownloadReport, { isFetching }] = useLazyDownloadReportQuery();
    const filters = [
        { id: 'all', label: 'All', icon: LayoutGrid, color: 'indigo', count: taskCounts?.all },
        { id: 'pending', label: 'Pending', icon: Circle, color: 'slate', count: taskCounts?.pending },
        { id: 'in-progress', label: 'In Progress', icon: Clock, color: 'amber', count: taskCounts?.inProgress },
        { id: 'completed', label: 'Completed', icon: CheckCircle2, color: 'emerald', count: taskCounts?.completed },
    ];

    async function handleReport() {
        try {
            const blob = await triggerDownloadReport().unwrap();

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = "report.xlsx";
            link.click();
        } catch (error) {
            toast.error("Failed to download Report");
        }
    }

    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            {/* Title */}
            <div>
                <h2 className="text-2xl sm:text-3xl font-bold bg-linear-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
                    My Tasks
                </h2>
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-2 p-1 bg-slate-800/30 rounded-lg border border-white/5">
                {filters.map((filter) => {
                    const Icon = filter.icon;
                    const isActive = activeFilter === filter.id;

                    return (
                        <button
                            key={filter.id}
                            onClick={() => onFilterChange(filter.id)}
                            className={`relative px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-2 ${isActive ? `bg-${filter.color}-500 text-white shadow-lg` : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'} cursor-pointer`}
                        >
                            <Icon size={15} />
                            <span>{filter.label}</span>
                            {filter.count !== undefined && filter.count > 0 && (
                                <span className={`
                                    ml-1 text-xs
                                    ${isActive ? 'text-white/80' : 'text-slate-500'}
                                `}>
                                    ({filter.count})
                                </span>
                            )}
                        </button>
                    );
                })}

                {/* Report button */}
                {role === "admin" && (
                    <button
                        onClick={handleReport}
                        disabled={isFetching}
                        className={`relative flex items-center justify-center gap-2 px-6 py-2.5 rounded-md font-bold transition-all duration-200 ${isFetching ? "bg-slate-800 text-slate-500 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer"}`}
                    >
                        {isFetching ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>Generating...</span>
                            </>
                        ) : (
                            <>
                                <FileText className="w-4 h-4" />
                                <span>Download Report</span>
                                <Download className="w-4 h-4 ml-1 opacity-50 group-hover:opacity-100 transition-opacity" />
                            </>
                        )}
                    </button>
                )}
            </div>
        </div>
    );
};

export default SimpleTaskFilter;