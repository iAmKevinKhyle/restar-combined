import {
  Form,
  Input,
  Select,
  Button,
  Card,
  App,
  Skeleton,
  Popconfirm,
  Col,
  Row,
} from "antd";
import { SaveOutlined, UnlockOutlined } from "@ant-design/icons";
import PageHeader from "../../components/PageHeader";
import { useNavigate, useParams } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";
import {
  getUser,
  resetUserPassword,
  updateUser,
} from "./../../api/usersHandler";
import { useEffect } from "react";

const { Option } = Select;

const UserEdit = () => {
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const navigate = useNavigate();
  const { id } = useParams();
  const { data, loading } = useFetch(getUser, { id });

  const handleSubmit = async (values) => {
    try {
      const res = await updateUser(id, values);

      if (!res.success) {
        throw new Error("Something went wrong when updating user!");
      }

      message.success(res.message || "User updated successfully!");
      navigate(-1);
    } catch (error) {
      message.error(error.message);
    }
  };

  const handlePasswordReset = async () => {
    try {
      const res = await resetUserPassword(id);

      message.success(
        res.message || "User password has been reset successfully!"
      );
    } catch (error) {
      message.error(error.message);
    }
  };

  useEffect(() => {
    if (!data) return;

    form.setFieldsValue({
      id: data?.id,
      username: data?.username,
      fullName: data?.fullName,
      role: data?.role,
      status: data?.status,
    });
  }, [form, data, message]);

  return (
    <>
      <PageHeader title={"Edit User"} showBack />
      {loading ? (
        <Skeleton.Node className="min-w-full min-h-[400px]" active />
      ) : (
        <Card title="Edit User" className="mx-auto shadow-md">
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            autoComplete="off"
            initialValues={{
              role: "Guest",
              status: "Active",
            }}
          >
            {/* HIDDEN FIELDS TO STOP BROWSER AUTO-FILL */}
            <input
              type="text"
              name="fake-username"
              autoComplete="username"
              style={{ display: "none" }}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Full Name */}
              <Form.Item
                label="Full Name"
                name="fullName"
                rules={[{ required: true, message: "Please enter full name" }]}
              >
                <Input placeholder="Enter full name" autoComplete="off" />
              </Form.Item>

              {/* Username */}
              <Form.Item
                label="Username"
                name="username"
                rules={[{ required: true, message: "Please enter username" }]}
              >
                <Input
                  placeholder="Enter username"
                  autoComplete="new-username"
                />
              </Form.Item>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Role */}
              <Form.Item
                label="Role"
                name="role"
                rules={[{ required: true, message: "Please select a role" }]}
              >
                <Select placeholder="Select role" autoComplete="off">
                  <Option value="admin">Admin</Option>
                  <Option value="manager">Manager</Option>
                  <Option value="cashier">Cashier</Option>
                </Select>
              </Form.Item>

              {/* Status */}
              <Form.Item
                label="Status"
                name="status"
                rules={[{ required: true, message: "Please select a status" }]}
              >
                <Select placeholder="Select status" autoComplete="off">
                  <Option value="active">Active</Option>
                  <Option value="inactive">Inactive</Option>
                </Select>
              </Form.Item>
            </div>

            {/* Submit */}
            {/* <Form.Item>
              <Popconfirm
                title="Update user?"
                description="Are you sure you want to edit this user?"
                onConfirm={() => form.submit()}
                okText="Yes"
                cancelText="No"
              >
                <Button type="primary" icon={<SaveOutlined />}>
                  Save Changes
                </Button>
              </Popconfirm>
              <Button style={{ marginLeft: 8 }} onClick={() => navigate(-1)}>
                Cancel
              </Button>
            </Form.Item> */}
            <Row justify="space-between" gutter={[12, 12]} className="mt-4">
              <Col>
                <Popconfirm
                  title="Confirm Update"
                  description="Are you sure you want to edit this user?"
                  onConfirm={() => form.submit()}
                  okText="Yes"
                  cancelText="No"
                >
                  <Button type="primary" icon={<SaveOutlined />}>
                    Save Changes
                  </Button>
                </Popconfirm>
                <Button style={{ marginLeft: 8 }} onClick={() => navigate(-1)}>
                  Cancel
                </Button>
              </Col>
              <Col>
                <Popconfirm
                  title="Reset Password"
                  description="Are you sure you want to reset password for this user?"
                  onConfirm={() => handlePasswordReset()}
                  okText="Yes"
                  cancelText="No"
                >
                  <Button icon={<UnlockOutlined />}>Reset Password</Button>
                </Popconfirm>
              </Col>
            </Row>
          </Form>
        </Card>
      )}
    </>
  );
};

export default UserEdit;
