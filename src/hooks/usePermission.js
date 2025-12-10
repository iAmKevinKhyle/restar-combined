import { useAuth } from "../context/AuthContext";
import { rolePermissions } from "../config/roleConfig";

// Function copied and adapted from ProtectedRoute.jsx
const normalize = (str) => str.replace(/-/g, "").toLowerCase();

function hasPermission(permissionObj, pathSegments) {
  if (!permissionObj) return false;

  const [current, ...rest] = pathSegments.map(normalize);
  const perm = permissionObj[current];

  // FIX from ProtectedRoute.jsx applied here for consistency
  if (perm === true) return rest.length === 0;
  if (typeof perm === "object" && rest.length === 0) return true;

  if (typeof perm === "object" && rest.length > 0) {
    return hasPermission(perm, rest);
  }

  return false;
}

export const usePermission = () => {
  const { user } = useAuth();
  const role = user?.role?.toLowerCase();
  const allowedRoutes = rolePermissions[role] || {};

  /**
   * Checks if the current user has the required permission.
   * @param {string} requiredPermissionKey The permission key, e.g., 'sales.report_generate'
   * @returns {boolean}
   */
  const check = (requiredPermissionKey) => {
    if (!requiredPermissionKey) return true; // No key means no restriction

    const pathSegments = requiredPermissionKey.split(".");
    return hasPermission(allowedRoutes, pathSegments);
  };

  return { check };
};