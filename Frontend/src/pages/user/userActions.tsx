import { CheckSquare, LayoutDashboard } from "lucide-react";

// User what to do
export const userActions = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: 'dashboard' },
    { name: 'Manage Tasks', icon: <CheckSquare size={20} />, path: 'manage-task' },
]

// Get user profile -> GET /api/users/profile
// Update user profile -> PUT /api/users/profile
// Get user tasks -> GET /api/tasks/user
// Update task -> PATCH /api/tasks/:id
