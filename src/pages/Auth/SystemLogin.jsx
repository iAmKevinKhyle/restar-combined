import { Form, Input, Button, Typography, theme, Card, App } from "antd";
import {
  EyeInvisibleOutlined,
  EyeTwoTone,
  LockOutlined,
  UserOutlined,
} from "@ant-design/icons";
import Logo from "../../components/Logo";
import { useNavigate } from "react-router-dom";
import ThemeButton from "../../components/ThemeButton";
import { loginUser } from "../../api/loginHandler";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getDefaultPassword } from "../../api/usersHandler";

const { Title, Text } = Typography;

export default function SystemLogin({ toggleTheme, darkTheme }) {
  const navigate = useNavigate();
  const { message } = App.useApp();
  const { login, setIsDefaultPassword } = useAuth();
  const [loading, setLoading] = useState(false);

  const {
    token: { colorBgBase, colorTextBase, colorBgContainer },
  } = theme.useToken();

  const onFinish = async (values) => {
    setLoading(true);

    try {
      const user = await loginUser(values);
      
      // if (user?.role?.toLowerCase() === "cashier") {
      //   throw new Error("Invalid user role!");
      // }

      if (user?.status?.toLowerCase() === "inactive") {
        throw new Error("Login Failed, This account has been deactivated!");
      }

      login(user.accessToken);
      
      message.success(`Welcome, ${user.fullName}!`);

      const defaultPassword = await getDefaultPassword();
      
      if (values.password === defaultPassword) {
        message.warning(`Please change your default password, redirecting to change password...`, 5);
        
        setIsDefaultPassword(true);
        navigate("/users/profile", { replace: true });
        return;
      }
      setIsDefaultPassword(false);

      // Redirect to dashboard
      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error(error);
      
      message.error(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen flex-col md:flex-row">
      {/* Left Side - Branding */}
      <div
        className="flex flex-col justify-center items-center md:w-1/2 w-full text-center p-8"
        style={{ background: colorBgBase }}
      >
        <div className="flex flex-col items-center space-y-6 w-full max-w-[300px]">
          <Logo />
          <div className="space-y-2">
            <Title
              level={2}
              className="hidden md:block text-4xl font-bold"
              style={{ color: colorTextBase }}
            >
              Restar Management System
            </Title>
            <Text
              className="text-xl font-light hidden md:block"
              style={{ color: colorTextBase }}
            >
              "Secure • Reliable • Efficient"
            </Text>
          </div>
          <Text
            className="md:hidden text-lg font-semibold"
            style={{ color: colorTextBase }}
          >
            Welcome Back, Login to Restar
          </Text>
        </div>
      </div>

      {/* Right Side - Login */}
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
            className="text-center mb-8 font-semibold"
            style={{ color: colorTextBase }}
          >
            Login to Restar
          </Title>

          <Form layout="vertical" onFinish={onFinish} className="space-y-6">
            {/* Username */}
            <Form.Item
              name="username"
              label={<span className="font-medium">Username</span>}
              rules={[
                { required: true, message: "Please enter your username!" },
                { min: 3, message: "Username must be at least 3 characters!" },
              ]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="Enter username"
                size="large"
                autoComplete="off"
              />
            </Form.Item>

            {/* Password */}
            <Form.Item
              name="password"
              label={<span className="font-medium">Password</span>}
              rules={[
                { required: true, message: "Please enter your password!" },
                { min: 6, message: "Password must be at least 6 characters!" },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Enter password"
                size="large"
                iconRender={(visible) =>
                  visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                }
                autoComplete="new-password"
              />
            </Form.Item>

            {/* Button */}
            <Form.Item>
              <Button
                type="primary"
                block
                size="large"
                htmlType="submit"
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
