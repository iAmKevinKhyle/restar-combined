import {
  Form,
  Input,
  Select,
  InputNumber,
  Button,
  Card,
  App,
  Checkbox,
  Popconfirm,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";
import PageHeader from "../../components/PageHeader";
import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import { addNewProduct } from "../../api/productHandler";
import ProductSelect from "../../components/ProductSelect";
import useBarcodeScannerFocusInput from "../../hooks/useBarcodeScannerFocusInput";

const { Option } = Select;

const ProductAddForm = () => {
  const [form] = Form.useForm();
  const [isExpirable, setIsExpirable] = useState(false);
  const { message } = App.useApp();
  const navigate = useNavigate();
  const barcodeInputRef = useRef(null);

  const handleSubmit = async (values) => {
    try {
      values.isExpirable = isExpirable;

      const res = await addNewProduct(values);

      // if (res.success !== true) {
      //   throw new Error(res.message || "Product creation failed");
      // }

      message.success(res.message || "Product added successfully");
      navigate("/products/list");
    } catch (error) {
      message.error("Failed to add product: " + error);
    }
  };

  // todo: test if working
  useBarcodeScannerFocusInput({
    targetRef: barcodeInputRef,
    onScan: (barcode) => {
      form.setFieldsValue({ barcode: barcode });
    },
  });

  return (
    <>
      <PageHeader title={"Add New Products"} showBack />
      <Card title="Add New Product" className="mx-auto shadow-md">
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            unit: "pcs",
          }}
        >
          {/* Name & Description */}
          <Form.Item
            label="Product Name"
            name="productName"
            rules={[{ required: true, message: "Please enter product name" }]}
          >
            <Input placeholder="Enter product name" />
          </Form.Item>

          <Form.Item label="Description" name="description">
            <Input.TextArea rows={3} placeholder="Enter product description" />
          </Form.Item>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Form.Item
              label="Barcode"
              name="barcode"
              rules={[{ required: true, message: "Please enter barcode" }]}
            >
              <Input ref={barcodeInputRef} placeholder="Enter Barcode" />
            </Form.Item>

            <Form.Item
              label="Restock Threshold"
              name="restockThreshold"
              rules={[{ required: true, message: "Enter restock threshold" }]}
            >
              <InputNumber min={0} style={{ width: "100%" }} placeholder="0" />
            </Form.Item>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Form.Item
              label="Cost Price"
              name="productCost"
              rules={[{ required: true, message: "Enter cost price" }]}
            >
              <InputNumber
                min={0}
                prefix="₱"
                style={{ width: "100%" }}
                placeholder="0.00"
              />
            </Form.Item>

            <Form.Item
              label="Selling Price"
              name="productPrice"
              rules={[{ required: true, message: "Enter selling price" }]}
            >
              <InputNumber
                min={0}
                prefix="₱"
                style={{ width: "100%" }}
                placeholder="0.00"
              />
            </Form.Item>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

            <Form.Item
              label="Category"
              name="category"
              rules={[{ required: true, message: "Please select a category" }]}
            >
              <ProductSelect />
            </Form.Item>
          </div>

          <Form.Item label="Is Expirable?" name="isExpirable" required>
            <Checkbox
              checked={isExpirable}
              onChange={(e) => setIsExpirable(e.target.checked)}
            >
              {isExpirable ? "Yes" : "No"}
            </Checkbox>
          </Form.Item>

          {/* Submit */}
          <Form.Item>
            <Popconfirm
              title="Add New Product"
              description="Are you sure you want to add this new product?"
              onConfirm={() => form.submit()}
              okText="Yes"
              cancelText="No"
            >
              <Button type="primary" icon={<PlusOutlined />}>
                Add Product
              </Button>
            </Popconfirm>
          </Form.Item>
        </Form>
      </Card>
    </>
  );
};

export default ProductAddForm;
