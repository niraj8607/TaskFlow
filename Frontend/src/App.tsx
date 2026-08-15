import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import useAuthInit from "./hooks/useAuthInit";
import { useEffect } from "react";
import { useAuth } from "./context/AuthContext";
import { setupInterceptors } from "./api/interceptor";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProtectedRoute from "./routes/ProtectedRoute";
import UserDashboard from "./pages/user/UserDashboard";
import UnauthorizedPage from "./pages/error/UnauthorizedPage";
import ProtectedPath from "./routes/ProtectedPath";
import { RootRedirect } from "./routes/RootRedirect";
import ErrorPage from "./pages/error/ErrorPage";
import Dashboard from "./components/Dashboard";
import ManageTask from "./components/ManageTask";
import CreateTask from "./components/CreateTask";
import Member from "./components/Member";
import ViewManageTask from "./components/ViewManageTask";
import { Toaster } from "react-hot-toast";

function App() {
  useAuthInit();
  const { token, setToken } = useAuth();

  useEffect(() => {
    setupInterceptors(() => token, setToken);
  }, [token]);

  return (
    <>
      <Toaster position="top-right" />
      <Routes>
        {/* Root Redirect */}
        <Route path="/" element={<RootRedirect />} />

        {/* Public Routes (can't access if logged in) */}
        <Route path="/login" element={<ProtectedPath><LoginPage /></ProtectedPath>} />
        <Route path="/register" element={<ProtectedPath><RegisterPage /></ProtectedPath>} />

        {/* Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<AdminDashboard />} >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="manage-tasks" element={<ManageTask />} />
            <Route path="create-task" element={<CreateTask />} />
            <Route path="edit/:id" element={<CreateTask />}/>
            <Route path="members" element={<Member />} />
          </Route>
        </Route>

        {/* User Routes */}
        <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
          <Route path="/user" element={<UserDashboard />} >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="manage-task" element={<ManageTask />} />
            <Route path="task/:id" element={<ViewManageTask />} />
          </Route>
        </Route>

        {/* Unauthorized Route */}
        <Route path="/unauthorized" element={<UnauthorizedPage />} />

        {/* error route */}
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </>
  )
}

export default App; 