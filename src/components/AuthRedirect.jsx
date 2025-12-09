import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AuthRedirect = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  const isLoginPage =
    location.pathname.startsWith("/login/inventory") ||
    location.pathname.startsWith("/login/pos") ||
    location.pathname.startsWith("/restar/login");

  // Only redirect if user is authenticated AND currently visiting a login page
  if (isAuthenticated && isLoginPage) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default AuthRedirect;
