import { useState } from "react";
import TaskCard from "./TaskCard"
import SimpleTaskFilter from "./SimpleTaskFilter";
import type { CompleteTaskData } from "../types/TaskType";

function UnionManageTask({ data, role, loader }: { data: CompleteTaskData, role: boolean, loader: boolean }) {
    const [activeTask, setActiveTask] = useState('all');

    // filtering tasks
    const filteredTask = data?.tasks.filter((task) => {
        if (activeTask === 'all') return true;
        if (activeTask === 'pending') return task.status === 'Pending';
        if (activeTask === 'completed') return task.status === 'Completed';
        if (activeTask === 'in-progress') return task.status === 'In-Progress';
        return true;
    })

    // count each tasks status
    const taskCounts = {
        all: data?.tasks.length,
        pending: data?.tasks.filter((task) => task.status === 'Pending').length,
        completed: data?.tasks.filter((task) => task.status === 'Completed').length,
        inProgress: data?.tasks.filter((task) => task.status === 'In-Progress').length,
    }
    return (
        <div className="px-4 py-0">
            <SimpleTaskFilter
                role={role ? "admin" : "user"}
                activeFilter={activeTask}
                onFilterChange={setActiveTask}
                taskCounts={taskCounts as { all: number; pending: number; completed: number; inProgress: number }}
            />
            <TaskCard role={role} tasks={filteredTask!} loader={loader} />
        </div>
    )
}

export default UnionManageTask;