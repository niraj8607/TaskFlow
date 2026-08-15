import { API_ENDPOINTS } from "../../constants/api";
import { apiSlice } from "../../services/apiSlice";
import type { CompleteTaskData, UserData, TaskFormData, Task } from "../../types/TaskType";

const taskApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // ============================ Admin Tasks ==========================================
        // get all created tasks (admin only)
        getTasks: builder.query<CompleteTaskData, void>({
            query: () => ({
                url: API_ENDPOINTS.Admin_User_Combine.GET_ALL_TASKS,
                method: "GET",
            }),
            providesTags: ["Task"],
        }),

        // get users (only for admin)
        getUsers: builder.query<{ usersWithCounts: UserData[] }, void>({
            query: () => {
                return {
                    url: API_ENDPOINTS.Admin_User_Combine.GET_ALL_USERS,
                    method: "GET",
                };
            },
            providesTags: ["Task"],
        }),

        // create task (only admin)
        createTask: builder.mutation<{ message: string, task: Task }, TaskFormData>({
            query: (task) => {
                return {
                    url: API_ENDPOINTS.Admin_User_Combine.CREATE_TASK,
                    method: "POST",
                    data: task,
                };
            },
            invalidatesTags: ["Task"],
        }),

        // Delete task (only admin)
        deleteTask: builder.mutation<{ message: string }, string>({
            query: (taskId) => {
                return {
                    url: `${API_ENDPOINTS.Admin_User_Combine.DELETE_TASK}/${taskId}`,
                    method: "DELETE",
                };
            },
            invalidatesTags: ["Task"],
        }),

        // Delete user (only admin)
        deleteUser: builder.mutation<{ message: string }, string>({
            query: (userId) => {
                return {
                    url: `${API_ENDPOINTS.Admin_User_Combine.DELETE_USER}/${userId}`,
                    method: "DELETE",
                };
            },
            invalidatesTags: ["Task"],
        }),

        // ============================= User Tasks =================================
        // get all tasks (user only)
        getUserTask: builder.query<CompleteTaskData, void>({
            query: () => {
                return {
                    url: API_ENDPOINTS.Admin_User_Combine.GET_USER_TASKS,
                    method: "GET",
                };
            },
            providesTags: ["Task"],
        }),

        // get task by id (only user)
        getTaskById: builder.mutation<{ task: Task }, string>({
            query: (id) => {
                return {
                    url: `${API_ENDPOINTS.Admin_User_Combine.GET_TASK_BY_ID}/${id}`,
                    method: "GET",
                };
            },
            invalidatesTags: ["Task"],
        }),

        // update checklist task status 
        updateTaskCheckListStatus: builder.mutation<{ task: Task }, { id: string; taskId: string; isCompleted: boolean }>({
            query: ({ id, taskId, isCompleted }) => {
                return {
                    url: `${API_ENDPOINTS.Admin_User_Combine.CREATE_TASK}/${id}/checklist/${taskId}`,
                    method: "PATCH",
                    body: { isCompleted }
                };
            },
            invalidatesTags: ["Task"],
        }),

        // update task
        updateTask: builder.mutation<{ message: string; task: Task }, { id: string; task: TaskFormData }>({
            query: ({ id, task }) => {
                return {
                    url: `${API_ENDPOINTS.Admin_User_Combine.CREATE_TASK}/${id}`,
                    method: "PATCH",
                    body: task
                };
            },
            invalidatesTags: ["Task"],
        }),

        // =================================== Report API ===================================
        // download report 
        downloadReport: builder.query<Blob, void>({
            query: () => {
                return {
                    url: API_ENDPOINTS.REPORT.GET_REPORT,
                    method: "GET",
                    responseType: "blob",
                };
            },
        }),

        // downlaod user reports 
        downloadUserReport: builder.query<Blob, void>({
            query: () => {
                return {
                    url: API_ENDPOINTS.REPORT.GET_USER_REPORT,
                    method: "GET",
                    responseType: "blob",
                }
            }
        }),

        // =================================== Generate Task API =============================
        // Generate API
        generateTask: builder.mutation<{ message: string; task: Partial<TaskFormData> }, { title: string }>({
            query: (data) => ({
                url: API_ENDPOINTS.AI.GENERATE_TASK,
                method: "POST",
                body: data,
            }),
        }),
    }),
});

export const { useGetTasksQuery, useGetUsersQuery, useCreateTaskMutation, useDeleteTaskMutation, useDeleteUserMutation, useGetUserTaskQuery, useGetTaskByIdMutation, useUpdateTaskCheckListStatusMutation, useUpdateTaskMutation, useLazyDownloadReportQuery, useLazyDownloadUserReportQuery, useGenerateTaskMutation } = taskApi;
