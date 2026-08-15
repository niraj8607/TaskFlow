import { API_ENDPOINTS } from "../constants/api";
import api from "./api";

// Keep track of interceptor IDs
let requestInterceptorId: number | null = null;
let responseInterceptorId: number | null = null;

// Public endpoints that don't require authentication
const PUBLIC_ENDPOINTS = [
    API_ENDPOINTS.AUTH.LOGIN,
    API_ENDPOINTS.AUTH.REGISTER,
    API_ENDPOINTS.AUTH.VERIFY_OTP,
    API_ENDPOINTS.AUTH.RESEND_OTP,
];

// Request interceptor
export const setupInterceptors = (getToken: () => string | null, setToken: (token: string | null) => void) => {
    // Eject previous interceptors if they exist
    if (requestInterceptorId !== null) {
        api.interceptors.request.eject(requestInterceptorId);
    }
    if (responseInterceptorId !== null) {
        api.interceptors.response.eject(responseInterceptorId);
    }

    requestInterceptorId = api.interceptors.request.use((config) => {
        const token = getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    });

    // Response interceptor
    responseInterceptorId = api.interceptors.response.use(
        (response) => response,
        async (error) => {
            const originalRequest = error.config;

            // Don't attempt refresh for public endpoints or refresh endpoint itself
            const isPublicEndpoint = PUBLIC_ENDPOINTS.some(endpoint => 
                originalRequest.url?.includes(endpoint)
            );
            const isRefreshEndpoint = originalRequest.url?.includes(API_ENDPOINTS.AUTH.REFRESH);

            // Only attempt refresh for protected endpoints (401 Unauthorized)
            if (error.response?.status === 401 && 
                !originalRequest._retry && 
                !isPublicEndpoint && 
                !isRefreshEndpoint) {
                
                originalRequest._retry = true;
                
                try {
                    const res = await api.post(API_ENDPOINTS.AUTH.REFRESH);
                    const newToken = res.data.accessToken;
                    setToken(newToken);
                    originalRequest.headers.Authorization = `Bearer ${newToken}`;
                    return api(originalRequest);
                } catch (refreshError) {
                    // Refresh failed - clear token and reject
                    setToken(null);
                    return Promise.reject(refreshError);
                }
            }
            
            return Promise.reject(error);
        }
    );
}