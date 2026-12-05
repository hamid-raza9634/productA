import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("hamid_admin_token"));

  function login(email, password) {
    return api.post("/api/auth/login", { email, password }).then(function (response) {
      const data = response.data || {};
      const newToken = data.token || data.accessToken || data?.data?.token;
      if (!newToken) {
        throw new Error("Login worked but the API response did not contain a token. Check your backend login response.");
      }
      localStorage.setItem("hamid_admin_token", newToken);
      setToken(newToken);
      return data;
    });
  }

  function logout() {
    localStorage.removeItem("hamid_admin_token");
    setToken(null);
  }

  return (
    <AuthContext.Provider value={{ token, login, logout, isAuthenticated: Boolean(token) }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}