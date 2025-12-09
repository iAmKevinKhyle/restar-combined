import { Menu, theme } from "antd";
import {
  BarChartOutlined,
  ShoppingCartOutlined,
  FileDoneOutlined,
  UsergroupAddOutlined,
  SettingOutlined,
  TruckOutlined,
  ProductOutlined,
} from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { rolePermissions } from "../config/roleConfig";

const rawItems = [
  { label: "Dashboard", key: "/dashboard", icon: <BarChartOutlined /> },
  { label: "Checkout", key: "/checkout", icon: <ShoppingCartOutlined /> },
  {
    label: "Products",
    icon: <ProductOutlined />,
    children: [
      { label: "Product List", key: "/products" },
      { label: "Add New Product", key: "/products/add" },
    ],
  },
  {
    label: "Stocks",
    icon: <TruckOutlined />,
    children: [
      { label: "Inventory", key: "/stocks/inventory" },
      { label: "Add Stocks", key: "/stocks/add" },
      { label: "Stocks Initial", key: "/stocks/initial" },
      { label: "Stocks In-Transit", key: "/stocks/in-transit" },
      { label: "Stocks Delivered", key: "/stocks/delivered" },
      { label: "Stocks Cancelled", key: "/stocks/cancelled" },
    ],
  },
  {
    label: "Receipt",
    key: "/receipt",
    icon: <FileDoneOutlined />,
    // children: [
    //   { label: "Receipt List", key: "/receipt" },
    // ],
  },
  {
    label: "Users",
    icon: <UsergroupAddOutlined />,
    children: [
      { label: "Users List", key: "/users" },
      { label: "Add User", key: "/users/add" },
    ],
  },
  { label: "Settings", icon: <SettingOutlined />, key: "/settings" },
];

const MenuItems = ({ setDrawerVisible }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const {
    token: { colorTextBase, colorBgContainer },
  } = theme.useToken();

  const allowedMenus = rolePermissions[user?.role?.toLowerCase()] || [];

  // Filter top-level menu items based on role
  const allowedItems = rawItems
    .map((item) => {
      // Check if top-level menu key is allowed
      const key = item.key?.replace("/", "").toLowerCase();
      const isAllowed = key
        ? allowedMenus.includes(key)
        : allowedMenus.includes(item.label.toLowerCase());

      if (item.children && isAllowed) {
        return { ...item }; // show all children if parent is allowed
      }

      if (!item.children && isAllowed) return item;

      return null;
    })
    .filter(Boolean);

  const navigateKey = (e) => {
    navigate(e.key);
    if (setDrawerVisible) setDrawerVisible(false);
  };

  // Active menu highlighting
  const findKeys = (items, path) => {
    let selected = null;
    // eslint-disable-next-line no-unused-vars
    let openKeys = [];

    for (const item of items) {
      // 1. Check for a direct path match first (e.g., /products/add)
      if (item.key === path) {
        return { selected: item.key, openKeys: [] };
      }

      // 2. Check children (if it's a submenu)
      if (item.children) {
        // Recursively search children
        const result = findKeys(item.children, path);

        if (result.selected) {
          // If a child is selected, we need to return the child's selected key
          // AND the current parent's key as an open key.
          return {
            selected: result.selected,
            openKeys: [item.key, ...result.openKeys],
          };
        }
      }

      // 3. Fallback check for paths starting with the parent's route
      // This is generally only needed for top-level keys that aren't submenus
      if (!item.children && item.key && path.startsWith(item.key)) {
        selected = item.key; // Use this as a fallback if no exact match is found later
      }
    }
    return { selected: selected, openKeys: [] };
  };

  const currentPath =
    location.pathname === "/" || location.pathname === ""
      ? "/dashboard"
      : location.pathname;
  const { selected: selectedKey, openKeys: defaultOpenKeys } = findKeys(
    rawItems,
    currentPath
  );

  return (
    <Menu
      mode="inline"
      selectedKeys={[selectedKey]}
      defaultOpenKeys={defaultOpenKeys}
      className="mt-8 flex flex-col gap-2 relative"
      items={allowedItems}
      onClick={navigateKey}
      style={{
        background: colorBgContainer,
        color: colorTextBase,
        borderRight: "none",
      }}
    />
  );
};

export default MenuItems;
