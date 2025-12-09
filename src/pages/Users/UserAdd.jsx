import { Form, Input, Select, Button, Card, App, Popconfirm } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import PageHeader from "../../components/PageHeader";
import { useNavigate } from "react-router-dom";
import { createUser, getDefaultPassword } from "../../api/usersHandler";

const { Option } = Select;

const UserAdd = () => {
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    try {
      const defaultPassword = await getDefaultPassword();

      // remap fields (because we used custom field names)
      const finalValues = {
        fullName: values.fullName,
        username: values._username, // real username
        password: defaultPassword,
        role: values.role,
        status: values.status,
      };

      const res = await createUser(finalValues);

      if (res.success !== true) {
        throw new Error(res.message || "User creation failed");
      }

      message.success(res.message || "User added successfully");
      navigate("/users/list");
    } catch (error) {
      message.error("Failed to add user: " + error);
    }
  };

  return (
    <>
      <PageHeader title={"Add New User"} showBack />
      <Card title="Add New User" className="mx-auto shadow-md">
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          autoComplete="off"
        >
          {/* Fake hidden fields to disable browser autofill */}
          <input
            type="text"
            name="fake-username"
            style={{ display: "none" }}
            autoComplete="username"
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

            {/* Username (renamed to avoid autofill) */}
            <Form.Item
              label="Username"
              name="_username"
              rules={[{ required: true, message: "Please enter username" }]}
            >
              <Input placeholder="Enter username" autoComplete="new-username" />
            </Form.Item>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Role */}
            <Form.Item
              label="Role"
              name="role"
              rules={[{ required: true, message: "Please select a role" }]}
            >
              <Select placeholder="Select role">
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
              <Select placeholder="Select status">
                <Option value="active">Active</Option>
                <Option value="inactive">Inactive</Option>
              </Select>
            </Form.Item>
          </div>

          {/* Submit */}
          <Form.Item>
            <Popconfirm
              title="Are you sure you want to add this user?"
              onConfirm={() => form.submit()}
              okText="Yes"
              cancelText="No"
            >
              <Button type="primary" icon={<UploadOutlined />}>
                Add User
              </Button>
            </Popconfirm>
          </Form.Item>
        </Form>
      </Card>
    </>
  );
};

export default UserAdd;
