import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { Button, Layout, Flex, theme } from "antd";
import AvatarPanel from "./AvatarPanel";
import { useEffect, useState } from "react";

const { Header } = Layout;

const CustomHeader = ({
  isMobile,
  collapsed,
  setCollapsed,
  setDrawerVisible,
  drawerVisible,
}) => {
  const {
    token: { colorBgContainer, colorTextBase, colorBorderSecondary },
  } = theme.useToken();

  const [user, setUser] = useState({ fullName: "", role: "", id: "" });

  useEffect(() => {
    const storedUser = sessionStorage.getItem("userInfo");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error("Invalid userInfo in sessionStorage:", err);
      }
    }
  }, []);


  const handleDrawer = () => {
    setDrawerVisible(!drawerVisible)
  }

  const handleSideBar = () => {
    setCollapsed(!collapsed)
  }

  return (
    <Header
      style={{
        padding: "1rem",
        background: colorBgContainer,
        color: colorTextBase,
        lineHeight: "normal",
        height: "auto",
        borderBottom: "1px solid " + colorBorderSecondary
      }}
    >
      <Flex justify="space-between" align="center">
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={isMobile ? handleDrawer : handleSideBar}
        />

        <AvatarPanel name={user.fullName} role={user.role} id={user.id} />
      </Flex>
    </Header>
  );
};

export default CustomHeader;
