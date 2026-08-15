import { useEffect } from "react";
import { useAuth } from "../context/AuthContext"
import api from "../api/api";
import { API_ENDPOINTS } from "../constants/api";

function useAuthInit() {
  const { setUser, setToken, setLoading } = useAuth();

  useEffect(() => {
    const initAuth = async () => {
      try {
        const res = await api.post(API_ENDPOINTS.AUTH.REFRESH);
        setUser(res.data.user);
        setToken(res.data.accessToken);
      } catch (error) {
        setUser(null);
        setToken(null);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);
}

export default useAuthInit