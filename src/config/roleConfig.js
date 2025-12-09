// roleConfig.js
export const rolePermissions = {
  admin: ["dashboard", "products", "stocks", "invoice", "receipt", "users", "settings", "checkout"],
  manager: ["dashboard", "products", "stocks", "invoice", "receipt"],
  cashier: ["dashboard", "checkout", "receipt"],
};
