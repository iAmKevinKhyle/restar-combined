import { useState } from "react";
import { Button, Modal, Form, InputNumber } from "antd";
import { EditOutlined } from "@ant-design/icons";

const UpdatePriceButton = ({ product, onUpdate, type, title="Update Price", size="small" }) => {
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  const showModal = () => {
    setOpen(true);
  };

  const handleSave = () => {
    form.validateFields().then((values) => {
      onUpdate(product._id, values.price, type);
      setOpen(false);
    });
  };

  return (
    <>
      <Button
        icon={<EditOutlined />}
        type="primary"
        size={size}
        ghost
        onClick={showModal}
      >
        {title}
      </Button>

      <Modal
        open={open}
        title={`${title} — ${product.productName}`}
        onOk={handleSave}
        okText="Save"
        onCancel={() => setOpen(false)}
        destroyOnHidden
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="New Price"
            name="price"
            rules={[
              { required: true, message: "Price is required" },
              { type: "number", min: 1, message: "Price must be greater than 0" },
            ]}
          >
            <InputNumber
              className="w-full"
              placeholder="Enter new price"
              min={1}
              step={1}
              addonBefore="₱"
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default UpdatePriceButton;
