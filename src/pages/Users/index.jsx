import { Navigate, Route, Routes } from "react-router-dom";
import UsersTable from "./UsersTable";
import NotFound from "../../NotFound";
import { theme } from "antd";
import UserAdd from "./UserAdd";
import UserView from "./UserView";
import UserEdit from "./UserEdit";

const Users = () => {
  const {
    token: { colorBgBase },
  } = theme.useToken();

  return (
    <div
      className="p-6 min-h-full"
      style={{ backgroundColor: colorBgBase }}
    >
      <Routes>
        <Route index element={<Navigate to="list" replace />} />
        <Route path="list" element={<UsersTable />} />
        <Route path="add" element={<UserAdd />} />
        <Route path=":id/view" element={<UserView />} />
        <Route path=":id/edit" element={<UserEdit />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default Users;
