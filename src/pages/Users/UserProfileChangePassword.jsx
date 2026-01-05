import { Modal, Form, Input, Button } from "antd";

const UpdatePasswordModal = ({ open, onClose, onSubmit, loading, isDefaultPassword }) => {
  const [form] = Form.useForm();

  const handleFinish = (values) => {
    onSubmit(values, () => form.resetFields());
  };

  return (
    <Modal
      title={isDefaultPassword ? "Change Default Password" : "Change Password"}
      open={open}
      onCancel={() => {
        form.resetFields();
        onClose();
      }}
      footer={null}
      centered
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        autoComplete="off"
      >
        {/* Current Password */}
        {/* <Form.Item
          label="Current Password"
          name="currentPassword"
          rules={[{ required: true, message: "Please enter your current password" }]}
        >
          <Input.Password placeholder="Enter current password" autoComplete="new-password" />
        </Form.Item> */}

        {/* New Password */}
        <Form.Item
          label="New Password"
          name="newPassword"
          rules={[
            { required: true, message: "Please enter a new password" },
            { min: 8, message: "Password must be at least 8 characters" },
            {
              pattern: /^(?=.*[A-Za-z])(?=.*\d).{8,}$/,
              message: "Password must contain letters and numbers",
            },
          ]}
        >
          <Input.Password placeholder="Enter new password" autoComplete="new-password" />
        </Form.Item>

        {/* Confirm Password */}
        <Form.Item
          label="Confirm New Password"
          name="confirmPassword"
          dependencies={["newPassword"]}
          rules={[
            { required: true, message: "Please confirm your new password" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("newPassword") === value) {
                  return Promise.resolve();
                }
                return Promise.reject("Passwords do not match!");
              },
            }),
          ]}
        >
          <Input.Password placeholder="Confirm new password" autoComplete="new-password" />
        </Form.Item>

        {/* Submit Button */}
        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block
            loading={loading}
          >
            Update Password
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UpdatePasswordModal;
