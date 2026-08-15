import Loader from '../../components/Loader';
import RecentTask from '../../components/RecentTask';
import StatsSection from '../../components/StatsSection';
import { useGetUserTaskQuery } from '../../features/tasks/TaskApi';
import type { User } from '../../types/AuthType'

function UserDashboardView({ user }: { user: User }) {
    const { data } = useGetUserTaskQuery();
    if (data === undefined) return <Loader />;
    
    return (
        <>
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="text-3xl font-bold">Welcome, {user?.name}</h2>
                    <p className="text-slate-400 mt-1">Manage and track your daily progress.</p>
                </div>
            </div>
            {/* stats */}
            <StatsSection statsTasks={data!} />
            {/* recent tasks */}
            <RecentTask tasks={data?.tasks!} />
        </>
    )
}

export default UserDashboardView