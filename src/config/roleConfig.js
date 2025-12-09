// roleConfig.js
export const rolePermissions = {
  admin: ["dashboard", "products", "stocks", "sales", "users", "settings", "checkout"],
  manager: ["dashboard", "products", "stocks", "sales"],
  cashier: ["dashboard", "stocks", "checkout", "sales"],
};
