import { Card, theme } from "antd";
import restarLogo from "/assets/restar-logo.png";

const Logo = ({ collapsed }) => {
  const {
    token: { colorBgContainer, colorTextBase },
  } = theme.useToken();

  return (
    <div className="flex items-center justify-center p-1.5 my-2 w-full">
      <Card
        variant="bordered"
        className="w-full h-12 flex items-center justify-center rounded-3xl shadow-md"
        style={{ background: colorBgContainer }}
      >
        <div className="flex items-center space-x-2">
          {/* LOGO IMAGE */}
          <img
            src={restarLogo}
            alt="Restar Logo"
            className="h-6 w-auto object-contain rounded-sm"
          />

          {/* TEXT (Hidden when collapsed) */}
          {!collapsed && (
            <span
              className="ml-1 uppercase text-sm whitespace-nowrap"
              style={{ color: colorTextBase }}
            >
              Restar Store
            </span>
          )}
        </div>
      </Card>
    </div>
  );
};

export default Logo;
