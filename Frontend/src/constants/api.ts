/**
 * API Endpoints for the application
 */

export const API_ENDPOINTS = {
    // Authentication
    AUTH: {
        LOGIN: "/auth/login",
        REGISTER: "/auth/register",
        VERIFY_OTP: "/auth/verify-email",
        RESEND_OTP: "/auth/resend-otp",
        LOGOUT: "/auth/logout",
        REFRESH: "/auth/refresh",
        ME: "/auth/me",
    },

    // Combine Tasks Actions
    Admin_User_Combine: {

        // Admin Actions
        GET_ALL_USERS: "/users",
        DELETE_USER: "/users",
        CREATE_TASK: "/tasks",
        GET_ALL_TASKS: "/tasks",
        UPDATE_ATTACHMENT: "/tasks/:id/attachment",
        DELETE_TASK: "/tasks",

        // User Actions
        GET_USER_PROFILE: "/users/profile",
        UPDATE_USER_PROFILE: "/users/profile",
        GET_USER_TASKS: "/tasks/user",
        GET_TASK_BY_ID: "/tasks",
    },

    // Report API Endpoints
    REPORT: {
        GET_REPORT: "/report",
        GET_USER_REPORT: "/report/user",
    },

    // Generate task with AI
    AI: {
        GENERATE_TASK: "/ai/generate"
    }
} as const;
