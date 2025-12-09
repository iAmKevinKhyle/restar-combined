// ProtectedRoute.jsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { rolePermissions } from "../config/roleConfig";

export default function ProtectedRoute({ required }) {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  // Not logged in → redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/restar/login" state={{ from: location }} replace />;
  }

  // If this route requires a permission
  if (required) {
    const role = user.role?.toLowerCase();
    const allowedRoutes = rolePermissions[role] || [];

    // If user does NOT have access to this route
    if (!allowedRoutes.includes(required)) {
      return <Navigate to="/not-found" replace />;
    }
  }

  return <Outlet />;
}
