import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AdminAuthContext = createContext(null);

export const AdminAuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const persistAuth = (token, account) => {
    localStorage.setItem("adminToken", token);
    setAdmin({ ...account, role: "admin" });
  };

  const clearAuth = () => {
    localStorage.removeItem("adminToken");
    setAdmin(null);
  };

  const loginAdmin = async (credentials) => {
    const { data } = await api.post("/auth/admin/login", credentials);
    persistAuth(data.token, data.admin);
    return data;
  };

  const logout = () => {
    clearAuth();
  };

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      setLoading(false);
      return;
    }

    api
      .get("/auth/me")
      .then(({ data }) => {
        if (data.user?.role !== "admin") {
          clearAuth();
          return;
        }
        setAdmin({ ...data.user, role: "admin" });
      })
      .catch(() => {
        clearAuth();
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        loading,
        isAuthenticated: !!admin,
        loginAdmin,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error("useAdminAuth must be used within AdminAuthProvider");
  }
  return context;
};
