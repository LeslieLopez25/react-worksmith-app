import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext.jsx";
import api from "../api/axios.js";
import { applyTheme } from "../utils/theme.js";

const MAX_WAIT_MS = 90000;
const RETRY_DELAY_MS = 4000;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    const checkAuth = async () => {
      const startedAt = Date.now();

      while (!ignore) {
        try {
          const response = await api.get("/api/auth/me");
          if (ignore) return;
          setUser(response.data);
          setIsLoggedIn(true);
          applyTheme(response.data.theme);
          break;
        } catch (error) {
          const status = error.response?.status;
          const serverNotReady = !status || status >= 500;
          if (!serverNotReady || Date.now() - startedAt > MAX_WAIT_MS) {
            if (ignore) return;
            setUser(null);
            setIsLoggedIn(false);
            break;
          }
          await wait(RETRY_DELAY_MS);
        }
      }

      if (!ignore) setLoading(false);
    };

    checkAuth();
    return () => {
      ignore = true;
    };
  }, []);

  const login = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    applyTheme(userData?.theme);
  };

  const logout = async () => {
    try {
      await api.post("/api/auth/logout");
    } catch (error) {
      console.log(error);
    } finally {
      setUser(null);
      setIsLoggedIn(false);
    }
  };

  const updateUser = (updatedData) => {
    setUser((prev) => ({ ...prev, ...updatedData }));
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, loading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};
