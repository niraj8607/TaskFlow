import api from "../api/api";
import { API_ENDPOINTS } from "../constants/api";
import { useAuth } from "../context/AuthContext";

export const useLogout = () => {
    const { setToken, setUser } = useAuth();
    const logout = async () => {
        try {
            await api.post(API_ENDPOINTS.AUTH.LOGOUT);
        } catch (error) {
            // error ignored
        } finally {
            setToken(null);
            setUser(null);
        }
    };
    return logout;
};
