import React, { useState } from "react";
import { Modal, Form, Input, Button, Divider, App, Select } from "antd";
import { refundSales } from "../../api/salesHandler";

export default function ReturnRefundComponent({ refresh, name, id }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { message } = App.useApp();

  const [reasonForm] = Form.useForm();
  //   const [loginForm] = Form.useForm();

  const handleSubmit = async () => {
    try {
      const reasonData = await reasonForm.validateFields();
      const refundData = {
        reason: reasonData.reason,
      };
      //   const loginData = await loginForm.validateFields();

      if (reasonData.reason === "others") {
        refundData.reason = reasonData.otherReason;
      }

      setLoading(true);

      //   const { username, password } = loginData;

      // EXAMPLE dummy validation
      //   if (!(username === "admin" && password === "1234")) {
      //     setLoading(false);
      //     return message.error("Invalid admin/manager credentials");
      //   }

      // If success:
      //   console.log("Reason:", refundData, id);
      //   console.log("Approved by:", username);
      const res = await refundSales(id, refundData);

      if (!res.success) {
        setLoading(false);
        return message.error(res.message || "Return/Refund failed");
      }

      message.success(res.message || "Return/Refund approved!");
      message.success(res.data.message || "Return/Refund approved!");

      refresh();

      setOpen(false);
      reasonForm.resetFields();
      //   loginForm.resetFields();
      setLoading(false);
    } catch (err) {
      console.log("Validation error");
    }
  };

  return (
    <>
      <Button type="primary" size="small" onClick={() => setOpen(true)}>
        Return / Refund
      </Button>

      <Modal
        title={`Return / Refund: ${name}`}
        open={open}
        onCancel={() => setOpen(false)}
        confirmLoading={loading}
        onOk={handleSubmit}
        okText="Return / Refund"
        width={550}
      >
        {/* Reason Form (Cashier Side) */}
        <Form layout="vertical" form={reasonForm}>
          <h3>Reason for Return/Refund</h3>

          {/* Select for Reason */}
          <Form.Item
            label="Reason"
            name="reason"
            rules={[{ required: true, message: "Please select a reason" }]}
          >
            <Select placeholder="Select reason">
              <Select.Option value="damaged">Damaged Item</Select.Option>
              <Select.Option value="wrong-item">
                Wrong Item Received
              </Select.Option>
              <Select.Option value="expired">Expired Item</Select.Option>
              <Select.Option value="not-satisfied">Not Satisfied</Select.Option>
              <Select.Option value="others">Others</Select.Option>
            </Select>
          </Form.Item>

          {/* Conditional TextArea for 'Others' */}
          <Form.Item
            noStyle
            shouldUpdate={(prev, curr) => prev.reason !== curr.reason}
          >
            {({ getFieldValue }) =>
              getFieldValue("reason") === "others" ? (
                <Form.Item
                  label="Other Reason (Please specify)"
                  name="otherReason"
                  rules={[
                    { required: true, message: "Please specify the reason" },
                  ]}
                >
                  <Input.TextArea
                    rows={3}
                    placeholder="Enter detailed reason..."
                  />
                </Form.Item>
              ) : null
            }
          </Form.Item>

          <Divider />
        </Form>

        {/* Admin/Manager Login Verification */}
        {/* <Form layout="vertical" form={loginForm}>
          <h3>Admin/Manager Verification</h3>

          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: "Required" }]}
          >
            <Input placeholder="Enter admin/manager username" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Required" }]}
          >
            <Input.Password placeholder="Enter password" />
          </Form.Item>

          <p style={{ fontSize: "12px", color: "#888" }}>
            *Admin/Manager authorization is required to approve return/refund.
          </p>
        </Form> */}
      </Modal>
    </>
  );
}
