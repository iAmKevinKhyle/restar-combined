import { Form, Input, Button, Typography, theme, App } from "antd";
import {
  EyeInvisibleOutlined,
  EyeTwoTone,
  LockOutlined,
  UserOutlined,
} from "@ant-design/icons";
import Logo from "../../components/Logo";
import { useNavigate } from "react-router-dom";
import ThemeButton from "../../components/ThemeButton";
import Card from "antd/es/card/Card";
import { loginUser } from "../../api/loginHandler";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const { Title, Text } = Typography;

export default function POSLogin({ toggleTheme, darkTheme }) {
  const navigate = useNavigate();
  const { message } = App.useApp();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const {
    token: { colorBgBase, colorTextBase, colorBgContainer },
  } = theme.useToken();

  const onFinish = async (values) => {
    setLoading(true);

    try {
      // Backend returns: { accessToken, fullName, ... }
      const user = await loginUser(values);

      // if (user?.role?.toLowerCase() === "manager") {
      //   throw new Error("Invalid user role!");
      // }

      if (user?.status?.toLowerCase() === "inactive") {
        throw new Error("Login Failed, This account has been deactivated!");
      }

      // AuthProvider handles decoding + saving user
      login(user.accessToken);

      message.success(`Welcome, ${user.fullName}!`);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      message.error(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen flex-col md:flex-row bg-gradient-to-br from-gray-50 to-gray-100">
      <div
        className="flex flex-col justify-center items-center md:w-1/2 w-full text-center p-8 relative overflow-hidden"
        style={{ background: colorBgBase }}
      >
        <div className="relative z-10 flex flex-col items-center space-y-6 w-full max-w-[300px]">
          <Logo />{" "}
          <div className="space-y-2">
            <Title
              level={2}
              className="hidden md:block text-4xl font-bold drop-shadow-lg"
              style={{ color: colorTextBase }}
            >
              POS System
            </Title>
            <Text
              className="text-xl font-light drop-shadow-md hidden md:block"
              style={{ color: colorTextBase }}
            >
              "Secure • Reliable • Efficient"
            </Text>
          </div>
          <Text
            className="md:hidden text-lg font-semibold"
            style={{ color: colorTextBase }}
          >
            Welcome Back, Login to POS
          </Text>
        </div>
      </div>

      <div
        className="flex flex-col justify-center items-center w-full md:w-1/2 h-full p-4 md:p-8"
        style={{ background: colorBgBase }}
      >
        <Card
          variant="bordered"
          className="w-full max-w-md p-8 rounded-2xl shadow-xl"
          style={{ background: colorBgContainer }}
        >
          <Title
            level={3}
            className="text-center mb-8 text-2xl font-semibold"
            style={{ color: colorTextBase }}
          >
            Welcome Back, Login to POS
          </Title>

          <Form layout="vertical" onFinish={onFinish} className="space-y-6">
            <Form.Item
              label={
                <span className="text-gray-700 font-medium">Username</span>
              }
              name="username"
              rules={[
                { required: true, message: "Please enter your username!" },
                { min: 3, message: "Username must be at least 3 characters!" },
              ]}
              className="mb-0"
            >
              <Input
                prefix={<UserOutlined className="text-gray-400" />}
                placeholder="Enter username"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>

            <Form.Item
              label={
                <span className="text-gray-700 font-medium">Password</span>
              }
              name="password"
              rules={[
                { required: true, message: "Please enter your password!" },
                { min: 6, message: "Password must be at least 6 characters!" },
              ]}
              className="mb-0"
            >
              <Input.Password
                prefix={<LockOutlined className="text-gray-400" />}
                placeholder="Enter password"
                size="large"
                className="rounded-lg"
                iconRender={(visible) =>
                  visible ? (
                    <EyeTwoTone className="text-gray-400" />
                  ) : (
                    <EyeInvisibleOutlined className="text-gray-400" />
                  )
                }
              />
            </Form.Item>

            <Form.Item className="mb-0">
              <Button
                type="primary"
                block
                htmlType="submit"
                size="large"
                className="rounded-lg font-semibold hover:opacity-80 shadow-md transition-all duration-200"
                loading={loading}
              >
                Sign In
              </Button>
            </Form.Item>
          </Form>
        </Card>

        <div className="absolute top-2 right-2">
          <ThemeButton toggleTheme={toggleTheme} darkTheme={darkTheme} />
        </div>
      </div>
    </div>
  );
}
