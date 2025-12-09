import { UserOutlined, LogoutOutlined } from "@ant-design/icons";
import { Avatar, Space, Button, theme, Popconfirm } from "antd";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"

const AvatarPanel = ({ name, role }) => {
  const navigate = useNavigate();
  const { logout } = useAuth()

  const {
    token: { colorBgSolidActive },
  } = theme.useToken();

  const handleLogout = () => {
    logout()
    navigate("/restar/login");
  };

  return (
    <Space direction="vertical" size={16} className="leading-none">
      <Space wrap size={16}>
        <Space
          className="rounded p-2 cursor-pointer border-x-2 transition-colors duration-200 avatar-panel-hover"
          style={{ borderColor: "transparent" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = colorBgSolidActive;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "transparent";
          }}
          onClick={() => {
            navigate(`/users/profile`);
          }}
        >
          <Avatar shape="square" size="default" icon={<UserOutlined />} />

          <span className="flex flex-col text-xs">
            <span>{name}</span>
            <span className="opacity-50 capitalize">{role}</span>
          </span>
        </Space>

        <Popconfirm
          title="Confirm Logout"
          description="Are you sure you want to log out?"
          okText="Yes"
          cancelText="No"
          onConfirm={handleLogout}
          okButtonProps={{ danger: true }}
          placement="leftTop"
        >
          <Button
            type="default"
            icon={<LogoutOutlined />}
            size="default"
            className="font-medium"
          >
          </Button>
        </Popconfirm>
      </Space>
    </Space>
  );
};

export default AvatarPanel;
