import type React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";

function ProtectedPath({ children }: { children: React.ReactNode }) {
    const { user, loading } = useAuth();

    if (loading) return <Loader />;

    if (user) {
        return user.role === "admin"
            ? <Navigate to="/admin" replace />
            : <Navigate to="/user" replace />;
    }

    return <>{children}</>
}

export default ProtectedPath;