import React, { useEffect, useState } from "react";
import {
  Card,
  Form,
  Input,
  Select,
  Button,
  InputNumber,
  Divider,
  Row,
  Col,
  App,
  Popconfirm,
  List,
} from "antd";
import { PlusOutlined, ReloadOutlined } from "@ant-design/icons";
import PageHeader from "../../components/PageHeader";
import { addStock } from "../../api/stocksHandler";
import { useProducts } from "../../hooks/useProducts";
import { useNavigate } from "react-router-dom";
import { refreshProducts } from "../../hooks/useProducts";

const { Option } = Select;

const StocksCreate = () => {
  const [overAllCost, setOverAllCost] = useState(0);
  const { message } = App.useApp();
  const navigate = useNavigate();
  const { products } = useProducts();
  const [items, setItems] = useState([]);
  const [form] = Form.useForm();

  const handleCreateStocks = async (values) => {
    if (!values.items || values.items.length === 0) {
      message.error("Please add at least one item to the stock.");
      return;
    }

    try {
      const newStocks = {
        referenceNumber: values.referenceNumber,
        status: "initial",
        productStocks: values.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      };

      // console.log(newStocks);

      const res = await addStock(newStocks);

      message.success(res.message || "Stocks added successfully");
      form.resetFields();
      form.setFieldsValue({ items: [] });
      setOverAllCost(0);
      navigate("/stocks/initial");
    } catch (error) {
      message.error("Failed to add stocks: " + error);
    }
  };

  const calculateOverallCost = (selectedItems) => {
    const total = selectedItems.reduce((acc, item) => {
      const product = items.find((p) => p._id === item.productId);

      const itemCost =
        product && product.currentCost
          ? parseFloat(product.currentCost) * item.quantity
          : 0;

      return acc + itemCost;
    }, 0);

    setOverAllCost(total);
  };

  useEffect(() => {
    setItems(products);
  }, [products]);

  return (
    <>
      <PageHeader title={"Add Stocks"} showBack />
      <Card title={"Add a new stock"} className="mx-auto shadow-md">
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCreateStocks}
          initialValues={{ products: [], status: "initial" }}
        >
          <Form.Item
            label="Reference No."
            name="referenceNumber"
            initialValue={`STI-###`}
          >
            <Input disabled />
          </Form.Item>

          {/* Status */}
          <Form.Item label="Status" name="status">
            <Input disabled />
          </Form.Item>

          {/* Items Multi-Select */}
          {/* ITEMS SECTION */}
          {/* todo: add a manual product refresh button: added but untested */}
          <label className="block mb-2">Items</label>
          <Form.List name="items">
            {(fields, { add, remove }) => (
              <>
                {fields.map((field, index) => (
                  <React.Fragment key={field.key}>
                    <Row gutter={[16, 16]} align="top">
                      {/* NAME (Product Selector) */}
                      <Col xs={24} sm={24} md={12} lg={9}>
                        <Form.Item
                          label="Name"
                          name={[field.name, "name"]}
                          rules={[
                            { required: true, message: "Select an item" },
                          ]}
                          style={{ marginBottom: 0 }}
                        >
                          <div
                            style={{
                              display: "flex",
                              gap: 6,
                              alignItems: "center",
                            }}
                          >
                            <Select
                              style={{ flex: 1 }}
                              placeholder="Select item"
                              showSearch
                              optionFilterProp="children"
                              popupMatchSelectWidth={false}
                              onSelect={(value) => {
                                const selectedProduct = items.find(
                                  (p) => p._id === value
                                );

                                form.setFieldValue(["items", field.name], {
                                  name: selectedProduct.productName,
                                  productId: selectedProduct._id,
                                  barcode: selectedProduct.barcode,
                                  quantity: 1,
                                });

                                calculateOverallCost(
                                  form.getFieldValue("items") || []
                                );
                              }}
                            >
                              {items.map((p) => (
                                <Option key={p._id} value={p._id}>
                                  {p.productName}
                                </Option>
                              ))}
                            </Select>

                            {/* Refresh Button */}
                            <Button
                              icon={<ReloadOutlined />}
                              onClick={refreshProducts} // your refresh function
                              type="default"
                              size="small"
                              title="Refresh Items"
                            />
                          </div>
                        </Form.Item>
                      </Col>

                      {/* PRODUCT ID */}
                      <Col xs={24} sm={24} md={12} lg={6}>
                        <Form.Item
                          label="Product ID"
                          name={[field.name, "productId"]}
                          style={{ marginBottom: 0 }}
                          rules={[
                            {
                              required: true,
                              message: "Product ID is required",
                            },
                          ]}
                          hidden
                        >
                          <Input disabled />
                        </Form.Item>

                        <Form.Item
                          label="Barcode"
                          name={[field.name, "barcode"]}
                          style={{ marginBottom: 0 }}
                          rules={[
                            {
                              required: true,
                              message: "Product Barcode is required",
                            },
                          ]}
                        >
                          <Input disabled />
                        </Form.Item>
                      </Col>

                      {/* QUANTITY */}
                      <Col xs={12} sm={12} md={9} lg={6}>
                        <Form.Item
                          label="Quantity"
                          name={[field.name, "quantity"]}
                          style={{ marginBottom: 0 }}
                          rules={[
                            { required: true, message: "Enter quantity" },
                          ]}
                        >
                          <InputNumber
                            min={1}
                            style={{ width: "100%" }}
                            onChange={() =>
                              calculateOverallCost(
                                form.getFieldValue("items") || []
                              )
                            }
                          />
                        </Form.Item>
                      </Col>

                      {/* REMOVE BUTTON */}
                      <Col xs={12} sm={12} md={3} lg={3}>
                        <Form.Item label="Actions" style={{ marginBottom: 0 }}>
                          <Button
                            danger
                            block
                            onClick={() => {
                              remove(field.name);
                              calculateOverallCost(
                                form.getFieldValue("items") || []
                              );
                            }}
                          >
                            Remove
                          </Button>
                        </Form.Item>
                      </Col>
                    </Row>

                    {index < fields.length - 1 && (
                      <Divider style={{ margin: "12px 0" }} />
                    )}
                  </React.Fragment>
                ))}

                <Form.Item style={{ marginTop: 16 }}>
                  <Button
                    type="dashed"
                    onClick={() =>
                      add({
                        name: "",
                        productId: "",
                        quantity: 0,
                      })
                    }
                    block
                    icon={<PlusOutlined />}
                  >
                    Add Item
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List>

          {/* Driver */}
          {/* <Form.Item
            label="Assigned Driver / Courier"
            name="driver"
            rules={[
              { required: true, message: "Please assign a driver/courier" },
            ]}
          >
            <Select placeholder="Select driver">
              {drivers.map((d) => (
                <Option key={d.id} value={d.name}>
                  {d.name}
                </Option>
              ))}
            </Select>
          </Form.Item> */}

          {/* Notes */}
          {/* <Form.Item label="Notes / Instructions" name="notes">
            <Input.TextArea
              rows={3}
              placeholder="Enter notes or stocks instructions"
            />
          </Form.Item> */}

          <Divider />

          {/* Overall Cost */}
          <List
            header={<div>Items Cost Breakdown:</div>}
            dataSource={form?.getFieldValue("items") || []}
            renderItem={(item) => (
              <List.Item className="flex justify-between">
                <span className="text-gray-400">{item.name}</span>
                <span className="text-gray-400">
                  ₱
                  {(() => {
                    const product = items.find((p) => p._id === item.productId);
                    const itemCost =
                      product && product.currentCost
                        ? parseFloat(product.currentCost) +
                          " x " +
                          item.quantity +
                          " "
                        : "0 x 0 ";
                    return itemCost;
                  })()}
                  = ₱
                  {(() => {
                    const product = items.find((p) => p._id === item.productId);
                    const itemCost =
                      product && product.currentCost
                        ? parseFloat(product.currentCost) * item.quantity
                        : 0;
                    return itemCost.toFixed(2);
                  })()}
                </span>
              </List.Item>
            )}
            footer={
              <div className="flex justify-between">
                <span>Overall Cost:</span>{" "}
                <span>₱{overAllCost.toFixed(2)}</span>
              </div>
            }
          />

          <Divider />

          {/* Submit */}
          <Form.Item>
            <Popconfirm
              title="Are you sure you want to add these stocks?"
              onConfirm={() => form.submit()}
              okText="Yes"
              cancelText="No"
            >
              <Button type="primary">Add Stocks</Button>
            </Popconfirm>
          </Form.Item>
        </Form>
      </Card>
    </>
  );
};

export default StocksCreate;
