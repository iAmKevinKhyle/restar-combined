// src/pages/PermissionDenied.jsx
import React from "react";
import { Result, Button, theme } from "antd";
import { useNavigate } from "react-router-dom";

const PermissionDenied = () => {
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
          status="403"
          title={
            <span className="text-4xl font-bold drop-shadow-sm">
              Permission Denied
            </span>
          }
          subTitle={
            <span className="text-lg">
              You don’t have permission to view this page or perform this action.
            </span>
          }
          icon={
            <img
              src="https://cdn-icons-png.flaticon.com/512/564/564619.png"
              alt="permission-denied"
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
          If you think you should have access, please contact the system administrator.
        </p>
      </div>
    </div>
  );
};

export default PermissionDenied;
