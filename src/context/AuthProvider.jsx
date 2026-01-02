// context/AuthProvider.jsx
import { useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // { id, username, role, fullName }
  const [token, setToken] = useState(null); // JWT token in memory
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isFirstTimeLogin, setIsFirstTimeLogin] = useState(false);
  const [loading, setLoading] = useState(true);

  // 🔐 Restore user info and token from sessionStorage on page load
  useEffect(() => {
    try {
      const savedToken = sessionStorage.getItem("accessToken");
      const savedUser = sessionStorage.getItem("userInfo");

      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Login Handler
   * Receives the JWT accessToken from backend
   */
  const login = (accessToken, extra) => {
    try {
      const decoded = jwtDecode(accessToken);

      const userInfo = {
        id: decoded._id,
        username: decoded.username,
        role: decoded.role,
        fullName: decoded.fullName,
      };

      // Save to sessionStorage (cleared when browser/tab closes)
      sessionStorage.setItem("accessToken", accessToken);
      sessionStorage.setItem("userInfo", JSON.stringify(userInfo));

      setToken(accessToken);
      setUser(userInfo);
      setIsAuthenticated(true);
      setIsFirstTimeLogin(extra.isFirstTimeLogin ?? false);
    } catch (err) {
      console.error("Invalid token", err);
    }
  };

  /**
   * Logout Handler
   */
  const logout = () => {
    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("userInfo");
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        isFirstTimeLogin,
        login,
        logout,
        loading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
