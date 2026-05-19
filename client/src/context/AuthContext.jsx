import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const persistAuth = (token, account) => {
    localStorage.setItem("token", token);
    setUser(account);
  };

  const clearAuth = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  const refreshUser = async () => {
    const { data } = await api.get("/auth/me");
    if (data.user?.role === "admin") {
      clearAuth();
      return null;
    }
    setUser(data.user);
    return data.user;
  };

  const registerUser = async (formData) => {
    const { data } = await api.post("/auth/register", formData);
    persistAuth(data.token, data.user);
    return data;
  };

  const loginUser = async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    persistAuth(data.token, data.user);
    return data;
  };

  const logout = () => {
    clearAuth();
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }

    refreshUser()
      .catch(() => clearAuth())
      .finally(() => setLoading(false));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        isAuthenticated: !!user,
        registerUser,
        loginUser,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
