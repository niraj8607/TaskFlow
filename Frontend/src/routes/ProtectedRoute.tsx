import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext"
import Loader from "../components/Loader";

type props = {
    allowedRoles?: ("admin" | "user")[];
}

function ProtectedRoute({ allowedRoles }: props) {
    const { user, loading } = useAuth();

    if (loading) return <Loader />;

    if (!user) return <Navigate to={'/login'} replace />;

    // check if user has allowed roles
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to={'/unauthorized'} replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute