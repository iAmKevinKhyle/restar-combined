import { Navigate, Route, Routes } from "react-router-dom";
import UsersTable from "./UsersTable";
import NotFound from "../../NotFound";
import { theme } from "antd";
import UserAdd from "./UserAdd";
import UserView from "./UserView";
import UserEdit from "./UserEdit";
import ProtectedRoute from "../../components/ProtectedRoute";

const Users = () => {
  const {
    token: { colorBgBase },
  } = theme.useToken();

  const routes = [
    { path: "list", element: <UsersTable />, permission: "users.list" },
    { path: "add", element: <UserAdd />, permission: "users.add" },
    {
      path: ":id/view",
      element: <UserView />,
      permission: "users.view",
    },
    {
      path: ":id/edit",
      element: <UserEdit />,
      permission: "users.edit",
    },
  ];

  return (
    <div className="p-6 min-h-full" style={{ backgroundColor: colorBgBase }}>
      <Routes>
        <Route index element={<Navigate to="list" replace />} />

        {routes.map((r) => (
          <Route
            key={r.path}
            element={<ProtectedRoute required={r.permission} />}
          >
            <Route path={r.path} element={r.element} />
          </Route>
        ))}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default Users;
