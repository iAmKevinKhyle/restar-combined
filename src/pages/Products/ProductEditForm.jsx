import { useEffect, useState } from "react";
import {
  Form,
  Input,
  InputNumber,
  Select,
  Button,
  Card,
  App,
  Checkbox,
  Skeleton,
  Popconfirm,
  Row,
  Col,
} from "antd";
import PageHeader from "../../components/PageHeader";
import { UploadOutlined } from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import {
  getProduct,
  updateCostPrice,
  updateProduct,
  updateSellingPrice,
} from "../../api/productHandler";
import { useFetch } from "../../hooks/useFetch";
import ProductSelect from "../../components/ProductSelect";
import { useRefresh } from "../../hooks/useRefresh";
import UpdatePriceButton from "./UpdatePriceButton";
import { usePermission } from "../../hooks/usePermission";

const { Option } = Select;

const ProductEditForm = () => {
  const [form] = Form.useForm();
  const [isExpirable, setIsExpirable] = useState(false);
  const { message } = App.useApp();
  const navigate = useNavigate();
  const { id } = useParams();
  const { key, refresh } = useRefresh();
  const { data, loading } = useFetch(getProduct, { id, key });
  const { check } = usePermission();
  const canUpdatePrice = check("products.update_price");

  // Load product details
  useEffect(() => {
    if (!data) return;

    try {
      form.setFieldsValue({
        productName: data?.productName,

        description: data?.description,
        category: data?.category,
        barcode: data?.barcode,
        productCost: data?.productCost.productCost.$numberDecimal,
        productPrice: data?.productPrice.productPrice.$numberDecimal,

        status: data?.status,
        quantity: data?.quantity,

        restockThreshold: data?.restockThreshold,
      });

      setIsExpirable(data?.isExpirable);
    } catch (error) {
      message.error("Failed to load product details: " + error);
    }
  }, [id, form, data, message]);

  const handleFinish = async (values) => {
    try {
      const newValues = {
        productNumber: data?.productNumber,
        status: values.status,
        barcode: values.barcode,
        productName: values.productName,
        category: values.category,
        description: values.description,
        isExpirable: isExpirable,
        restockThreshold: values.restockThreshold,
      };

      const res = await updateProduct(id, newValues);

      message.success(res.message || "Product updated successfully!");
      navigate(-1);
    } catch (error) {
      message.error("Failed to update product: " + error);
    }
  };

  const onUpdate = async (id, newPrice, type) => {
    try {
      let res;

      switch (type) {
        case "cpd":
          res = await updateCostPrice(id, { productCost: newPrice });
          break;
        case "spd":
          res = await updateSellingPrice(id, { productPrice: newPrice });
          break;
        default:
          throw new Error("Invalid Update Type!");
      }

      if (!res.success) {
        throw new Error("Update Failed!");
      }

      refresh();
      message.success(res.message || "Price has been updated Successfully!");
    } catch (error) {
      message.error(error.message);
    }
  };

  return (
    <>
      <PageHeader title={"Edit Product"} showBack />
      {loading ? (
        <Skeleton.Node className="min-w-full min-h-[400px]" active />
      ) : (
        <Card title={`Editing Product: ${data?.productNumber}`} variant={false}>
          <Form
            form={form}
            layout="vertical"
            onFinish={handleFinish}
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
              <Input.TextArea
                rows={3}
                placeholder="Enter product description"
              />
            </Form.Item>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Form.Item
                label="Barcode"
                name="barcode"
                rules={[{ required: true, message: "Please enter barcode" }]}
              >
                <Input placeholder="Enter Barcode" />
              </Form.Item>

              <Form.Item
                label="Restock Threshold"
                name="restockThreshold"
                rules={[{ required: true, message: "Enter restock threshold" }]}
              >
                <InputNumber
                  min={0}
                  style={{ width: "100%" }}
                  placeholder="0"
                />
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
                  disabled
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
                  disabled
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
                rules={[
                  { required: true, message: "Please select a category" },
                ]}
              >
                <ProductSelect value={data?.category} />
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
            <Row justify="space-between" gutter={[12, 12]} className="mt-4">
              <Col>
                <Popconfirm
                  title="Update Product"
                  description="Are you sure you want to update this product?"
                  onConfirm={() => form.submit()}
                  okText="Yes"
                  cancelText="No"
                >
                  <Button type="primary" icon={<UploadOutlined />}>
                    Update Product
                  </Button>
                </Popconfirm>
              </Col>
              <Col className="flex gap-2">
                {canUpdatePrice && (
                  <>
                    <UpdatePriceButton
                      product={data}
                      onUpdate={onUpdate}
                      type="cpd"
                      size="default"
                      title="Update Cost Price"
                    />
                    <UpdatePriceButton
                      product={data}
                      onUpdate={onUpdate}
                      type="spd"
                      size="default"
                      title="Update Selling Price"
                    />
                  </>
                )}
              </Col>
            </Row>
          </Form>
        </Card>
      )}
    </>
  );
};

export default ProductEditForm;
