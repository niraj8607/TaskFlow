import { Calendar, CheckSquare, LayoutDashboard, Users } from "lucide-react";

// Admin what to do
export const AdminActions = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: 'dashboard' },
    { name: 'Manage Tasks', icon: <CheckSquare size={20} />, path: 'manage-tasks' },
    { name: 'Create Task', icon: <Calendar size={20} />, path: 'create-task' },
    { name: 'Team Members', icon: <Users size={20} />, path: 'members' },
];

// Get all users -> GET /api/users
// Delete user -> DELETE /api/users/:id
// Create task -> POST /api/tasks
// Get all tasks -> GET /api/tasks
// Update task -> PATCH /api/tasks/:id
// Update attachment -> PATCH /api/tasks/:id/attachment
