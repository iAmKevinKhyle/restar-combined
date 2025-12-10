import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { rolePermissions } from "../config/roleConfig";

// Normalize keys: remove dash, lowercase
const normalize = (str) => str.replace(/-/g, "").toLowerCase();

function hasPermission(permissionObj, pathSegments) {
  if (!permissionObj) return false;

  const [current, ...rest] = pathSegments.map(normalize);
  const perm = permissionObj[current];

  if (perm === true) return rest.length === 0;
  
  // FIX: Allow access to parent route if its permission is an object
  if (typeof perm === "object" && rest.length === 0) return true;

  if (typeof perm === "object" && rest.length > 0) {
    return hasPermission(perm, rest);
  }

  return false;
}

export default function ProtectedRoute({ required }) {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/restar/login" state={{ from: location }} replace />;
  }

  if (required) {
    const role = user.role?.toLowerCase();
    const allowedRoutes = rolePermissions[role] || {};

    const pathSegments = required.split(".");
    const permitted = hasPermission(allowedRoutes, pathSegments);

    if (!permitted) return <Navigate to="/permission-denied" replace />;
  }

  return <Outlet />;
}