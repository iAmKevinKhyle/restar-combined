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
    key: "/products",
    icon: <ProductOutlined />,
    children: [
      { label: "Product List", key: "/products/list" },
      { label: "Add New Product", key: "/products/add" },
    ],
  },
  {
    label: "Stocks",
    key: "/stocks",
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
    label: "Sales",
    key: "/sales",
    icon: <FileDoneOutlined />,
    // children: [
    //   { label: "Sales List", key: "/sales" },
    // ],
  },
  {
    label: "Users",
    icon: <UsergroupAddOutlined />,
    key: "/users",
    children: [
      { label: "Users List", key: "/users/list" },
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

  const allowed = rolePermissions[user?.role?.toLowerCase()] || {};

  const allowedItems = rawItems
    .map((item) => {
      const key = item.key?.replace("/", "").toLowerCase();
      const perm = allowed[key];

      // If no permission → skip this whole menu
      if (!perm) return null;

      // If the item has no children → return directly
      if (!item.children) return item;

      // If parent has children, filter them using rolePermissions
      const filteredChildren = item.children.filter((child) => {
        const childKey = child.key
          .replace(item.key, "") // remove parent prefix
          .replace("/", "")
          .toLowerCase();

        // childKey = "add", "inventory", "delivered"
        return perm[childKey];
      });

      // If role has no allowed children → hide entire menu
      if (filteredChildren.length === 0) return null;

      return { ...item, children: filteredChildren };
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
