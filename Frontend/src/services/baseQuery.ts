import type { BaseQueryFn } from "@reduxjs/toolkit/query";
import api from "../api/api";

export const axiosBaseQuery = (): BaseQueryFn =>
    async ({ url, method, body, data, params, responseType }) => {
        try {
            const result = await api({
                url,
                method,
                data: body || data,
                params,
                responseType: responseType || "json"
            });

            return { data: result.data };
        } catch (error: any) {
            return {
                error: {
                    status: error.response?.status,
                    data: error.response?.data,
                },
            };
        }
    };