import { Button, Drawer, theme } from "antd";
import { MenuOutlined, CloseOutlined } from "@ant-design/icons";
import Logo from "./Logo";
import Menu from "./Menu";
import ThemeButton from "./ThemeButton";

const CustomDrawer = ({
  setDrawerVisible,
  drawerVisible,
  toggleTheme,
  darkTheme,
}) => {
  const {
    token: { colorBgContainer, colorTextBase, colorIcon, colorBorderSecondary },
  } = theme.useToken();

  const footerHeight = 64; // reserve space for ThemeButton

  return (
    <>
      {/* Drawer */}
      <Drawer
        title={<Logo collapsed={false} />}
        placement="left"
        closable
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        closeIcon={<CloseOutlined style={{ color: colorIcon }} />}
        styles={{
          body: {
            padding: 0,
            background: colorBgContainer,
            color: colorTextBase,
            display: "flex",
            flexDirection: "column",
            height: "100%",
            borderRight: "1px solid " + colorBorderSecondary,
          },
          header: {
            background: colorBgContainer,
            color: colorTextBase,
            borderBottom: "none",
            borderRight: "1px solid " + colorBorderSecondary,
          },
        }}
      >
        {/* Scrollable Menu area */}
        <div
          style={{
            flex: "1 1 auto",
            overflowY: "auto",
            minHeight: 0,
            paddingBottom: footerHeight,
          }}
        >
          <Menu setDrawerVisible={setDrawerVisible} />
        </div>

        {/* Footer with Theme Button */}
        <div
          style={{
            flex: "0 0 auto",
            borderTop: "1px solid " + colorBorderSecondary,
            padding: 12,
            background: colorBgContainer,
          }}
        >
          <ThemeButton toggleTheme={toggleTheme} darkTheme={darkTheme} />
        </div>
      </Drawer>
    </>
  );
};

export default CustomDrawer;
