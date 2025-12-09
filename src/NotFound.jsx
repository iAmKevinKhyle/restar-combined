// src/pages/NotFound.jsx
import React from "react";
import { Result, Button, theme } from "antd";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  const {
    token: { colorBgContainer, colorTextSecondary },
  } = theme.useToken();

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-6"
      style={{
        background: colorBgContainer,
      }}
    >
      <div className="text-center max-w-3xl">
        <Result
          status="404"
          title={
            <span className="text-4xl font-bold text-gray-800 drop-shadow-sm">
              Page Not Found
            </span>
          }
          subTitle={
            <span className="text-gray-600 text-lg">
              The page you're looking for doesn't exist or has been moved.
            </span>
          }
          icon={
            <img
              src="https://cdn-icons-png.flaticon.com/512/580/580185.png"
              alt="not-found"
              className="w-40 opacity-90 mx-auto mb-4"
            />
          }
          extra={
            <Button
              type="primary"
              size="large"
              onClick={() => navigate("/dashboard")}
            >
              Back to Dashboard
            </Button>
          }
        />

        <p className="text-sm mt-8" style={{ color: colorTextSecondary }}>
          If you believe this is a mistake, please contact the system
          administrator.
        </p>
      </div>
    </div>
  );
};

export default NotFound;
