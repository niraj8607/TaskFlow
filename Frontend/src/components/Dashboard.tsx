import { useAuth } from "../context/AuthContext"
import AdminDashboardView from "../pages/admin/AdminDashboardView";
import UserDashboardView from "../pages/user/UserDashboardView";
import VerifyCode from "./VerifyCode";

function Dashboard() {
    const { user } = useAuth();
    if (!user?.isVerified) return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
        <div className="w-full">
            <VerifyCode email={user?.email!} />
        </div>
    </div>;

    return (
        <>
            {user?.role === "admin" ?
                (<AdminDashboardView user={user!} />) :
                (<UserDashboardView user={user!} />)}
        </>
    )
}

export default Dashboard