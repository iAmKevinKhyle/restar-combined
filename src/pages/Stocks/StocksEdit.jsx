import { useEffect, useState } from "react";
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
  Skeleton,
  DatePicker,
  List,
  Popconfirm,
} from "antd";
import {
  CloseCircleOutlined,
  PlusOutlined,
  SaveOutlined,
  SendOutlined,
} from "@ant-design/icons";
import PageHeader from "../../components/PageHeader";
import {
  getStock,
  markStockAsDelivered,
  updateStock,
} from "../../api/stocksHandler";
import { useFetch } from "../../hooks/useFetch";
import { useNavigate, useParams } from "react-router-dom";
import { useProducts } from "../../hooks/useProducts";
import React from "react";
import dayjs from "dayjs";

const { Option } = Select;

const StocksEdit = () => {
  const [form] = Form.useForm();
  const [items, setItems] = useState([]);
  const [overAllCost, setOverAllCost] = useState(0);
  const { message } = App.useApp();
  const { id } = useParams();
  const { data, loading } = useFetch(getStock, { id });
  const { products } = useProducts();
  const navigate = useNavigate();

  const handleUpdateStocks = async (values) => {
    if (!values.items || values.items.length === 0) {
      message.error("Please add at least one item to the stock.");
      return;
    }

    try {
      const updatedStocks = {
        status: values.status,
        productStocks: values.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      };

      const res = await updateStock(id, updatedStocks);

      if (!res.success) {
        throw new Error(res.message || "Stocks update failed!");
      }

      message.success(res.message || "Stocks updated successfully!");
      navigate("/stocks/initial");
    } catch (error) {
      message.error("Failed to patch stocks: " + error);
    }
  };

  const handleCancelStocks = async (values) => {
    const currentStocks = {
      status: values.status,
      productStocks: values.productStocks.map((item) => ({
        productId: item.productId._id,
        quantity: item.quantity,
      })),
    };

    try {
      const res = await updateStock(id, currentStocks);

      if (!res.success) {
        throw new Error(res.message || "Stocks cancel failed!");
      }

      message.success(res.message || "Stocks cancelled successfully!");
      navigate("/stocks/cancelled");
    } catch (error) {
      message.error("Failed to cancel stocks: " + error);
    }
  };

  const handleDispatchStocks = async (values) => {
    const currentStocks = {
      status: values.status,
      productStocks: values.productStocks.map((item) => ({
        productId: item.productId._id,
        quantity: item.quantity,
      })),
    };

    try {
      const res = await updateStock(id, currentStocks);
      if (!res.success) {
        throw new Error(res.message || "Stocks dispatch failed!");
      }

      message.success(res.message || "Stocks dispatched successfully!");
      navigate("/stocks/intransit");
    } catch (error) {
      message.error("Failed to dispatch stocks: " + error);
    }
  };

  const handleMarkDelivered = async (values, items) => {
    try {
      await form.validateFields();

      const mappedStocks = await values.productStocks.map((item) => {
        const findItem = items.find((i) => item.productId._id == i.productId);

        return {
          ...item,
          expirationDate: findItem?.isExpirable
            ? dayjs(findItem.expirationDate).format("YYYY-MM-DD")
            : null,
        };
      });

      const stockData = {
        status: "delivered",
        productStocks: mappedStocks,
      };

      const res = await markStockAsDelivered(id, stockData);

      if (!res.success) {
        throw new Error(res.message || "Marking as delivered failed!");
      }

      message.success(res.message || "Marked as delivered successfully!");
      navigate("/stocks/delivered");
    } catch (error) {
      message.error(
        error?.errorFields[0]?.errors[0] ?? "Failed to patch stocks!"
      );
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

  useEffect(() => {
    if (data) {
      const mapped = data.productStocks.map((s) => ({
        name: s.productId.productName,
        productId: s.productId._id,
        quantity: s.quantity,
        isExpirable: s.productId.isExpirable,
      }));

      form.setFieldsValue({
        referenceNumber: data.stockIn.referenceNumber,
        status: data.stockIn.status,
        items: mapped,
      });

      setOverAllCost(parseFloat(data.stockIn.overAllCost.$numberDecimal));
    }
  }, [data, form]);

  return (
    <>
      <PageHeader title={"Edit Stocks"} showBack />

      {loading ? (
        <Skeleton.Node className="min-w-full min-h-[500px]" active />
      ) : (
        <Card
          title={`Editing Stocks: ${data.stockIn.referenceNumber || ""}`}
          className="mx-auto shadow-md"
        >
          {!["initial", "in-transit"].includes(data.stockIn.status) ? (
            <p>
              Only stocks with status "Initial" and "In-Transit" can be edited.
            </p>
          ) : (
            <Form
              form={form}
              layout="vertical"
              onFinish={handleUpdateStocks}
              initialValues={{ items: [] }}
            >
              {/* Reference No. (read-only) */}
              <Form.Item label="Reference No." name="referenceNumber">
                <Input disabled />
              </Form.Item>

              {/* Status */}
              <Form.Item
                label="Status"
                name="status"
                rules={[{ required: true, message: "Please select a status" }]}
              >
                <Select placeholder="Select status" disabled>
                  {/* <Option value="pending">Pending</Option> */}
                  <Option value="initial">Initial</Option>
                  <Option value="in-transit">In-Transit</Option>
                  <Option value="delivered">Delivered</Option>
                  <Option value="cancelled">Cancelled</Option>
                </Select>
              </Form.Item>

              {/* Items Multi-Select */}
              <label className="block mb-2">Items</label>
              <Form.List name="items">
                {(fields, { add, remove }) => (
                  <>
                    {fields.map((field, index) => (
                      <React.Fragment key={field.key}>
                        <Row gutter={[16, 16]} align="top">
                          {/* NAME */}
                          <Col
                            xs={24}
                            sm={24}
                            md={12}
                            lg={data.stockIn.status === "in-transit" ? 9 : 12}
                          >
                            <Form.Item
                              label="Name"
                              style={{ marginBottom: 0 }}
                              name={[field.name, "name"]}
                              rules={[
                                { required: true, message: "Select an item" },
                              ]}
                            >
                              <Select
                                placeholder="Select item"
                                onSelect={(value) => {
                                  const selectedProduct = items.find(
                                    (p) => p._id === value
                                  );
                                  form.setFieldsValue({
                                    items: form
                                      .getFieldValue("items")
                                      .map((item, idx) =>
                                        idx === field.name
                                          ? {
                                              ...item,
                                              name: selectedProduct.productName,
                                              productId: selectedProduct._id,
                                              barcode: selectedProduct.barcode,
                                              quantity: 1,
                                            }
                                          : item
                                      ),
                                  });

                                  calculateOverallCost(
                                    form.getFieldValue("items") || []
                                  );
                                }}
                                showSearch
                                optionFilterProp="name"
                                popupMatchSelectWidth={false}
                                disabled={["in-transit"].includes(
                                  data.stockIn.status
                                )}
                              >
                                {items.map((p) => (
                                  <Option
                                    key={p._id}
                                    value={p._id}
                                    name={p.productName}
                                  >
                                    {p.productName}
                                  </Option>
                                ))}
                              </Select>
                            </Form.Item>
                          </Col>

                          {/* PRODUCT ID */}
                          <Col xs={24} sm={24} md={12} lg={6}>
                            <Form.Item
                              label="Product ID"
                              style={{ marginBottom: 0 }}
                              name={[field.name, "productId"]}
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
                          <Col xs={24} sm={12} md={12} lg={3}>
                            <Form.Item
                              label="Quantity"
                              style={{ marginBottom: 0 }}
                              name={[field.name, "quantity"]}
                              rules={[
                                { required: true, message: "Enter quantity" },
                              ]}
                            >
                              <InputNumber
                                min={1}
                                placeholder="Qty"
                                style={{ width: "100%" }}
                                onChange={() =>
                                  calculateOverallCost(
                                    form.getFieldValue("items") || []
                                  )
                                }
                                disabled={["in-transit"].includes(
                                  data.stockIn.status
                                )}
                              />
                            </Form.Item>
                          </Col>

                          {/* EXPIRATION */}
                          {!["in-transit"].includes(
                            data.stockIn.status
                          ) ? null : (
                            <Col xs={24} sm={12} md={12} lg={6}>
                              {form.getFieldValue("items")?.[field.name]
                                ?.isExpirable ? (
                                // --- SHOW DATE PICKER WHEN EXPIRABLE ---
                                <Form.Item
                                  label="Expiration Date"
                                  style={{ marginBottom: 0 }}
                                  name={[field.name, "expirationDate"]}
                                  rules={[
                                    {
                                      required: true,
                                      message: "Please set expiration date",
                                    },
                                  ]}
                                >
                                  <DatePicker
                                    style={{ width: "100%" }}
                                    format="YYYY-MM-DD"
                                    valueFormat="YYYY-MM-DD"
                                  />
                                </Form.Item>
                              ) : (
                                // --- SHOW DISABLED INPUT WHEN NOT EXPIRABLE ---
                                <Form.Item
                                  label="Expiration Date"
                                  style={{ marginBottom: 0 }}
                                  initialValue={null}
                                >
                                  <Input disabled placeholder="No Expiry" />
                                </Form.Item>
                              )}
                            </Col>
                          )}

                          {/* REMOVE BUTTON */}
                          {!["initial"].includes(data.stockIn.status) ? null : (
                            <Col
                              xs={24}
                              sm={
                                data.stockIn.status === "in-transit" ? 24 : 12
                              }
                              md={12}
                              lg={3}
                            >
                              <Form.Item
                                label="Actions"
                                style={{ marginBottom: 0 }}
                              >
                                <Button
                                  danger
                                  onClick={() => {
                                    remove(field.name);
                                    calculateOverallCost(
                                      form.getFieldValue("items") || []
                                    );
                                  }}
                                  block
                                >
                                  Remove
                                </Button>
                              </Form.Item>
                            </Col>
                          )}
                        </Row>

                        {index < fields.length - 1 && (
                          <Divider style={{ margin: "12px 0" }} />
                        )}
                      </React.Fragment>
                    ))}

                    {!["initial"].includes(data.stockIn.status) ? null : (
                      <Form.Item style={{ marginTop: 16 }}>
                        <Button
                          type="dashed"
                          onClick={() => add()}
                          block
                          icon={<PlusOutlined />}
                        >
                          Add Item
                        </Button>
                      </Form.Item>
                    )}
                  </>
                )}
              </Form.List>

              <Divider />

              <List
                header={<div>Items Cost Breakdown:</div>}
                dataSource={form.getFieldValue("items") || []}
                renderItem={(item) => (
                  <List.Item className="flex justify-between">
                    <span className="text-gray-400">{item.name}</span>
                    <span className="text-gray-400">
                      ₱
                      {(() => {
                        const product = items.find(
                          (p) => p._id === item.productId
                        );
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
                        const product = items.find(
                          (p) => p._id === item.productId
                        );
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

              <Row justify="end" gutter={[12, 12]} className="mt-4">
                {data?.stockIn?.status === "initial" && (
                  <>
                    <Col>
                      <Popconfirm
                        title="Confirm Update"
                        description="Are you sure you want to update these initial stocks?"
                        onConfirm={() => form.submit()}
                        okText="Yes"
                        cancelText="No"
                      >
                        <Button type="primary" icon={<SaveOutlined />}>
                          Save Changes
                        </Button>
                      </Popconfirm>
                    </Col>

                    <Col>
                      <Popconfirm
                        title="Confirm Cancellation"
                        description="This will mark the initial stocks as cancelled. Continue?"
                        onConfirm={() =>
                          handleCancelStocks({
                            status: "cancelled",
                            productStocks: data.productStocks,
                          })
                        }
                        okText="Yes"
                        cancelText="No"
                      >
                        <Button danger icon={<CloseCircleOutlined />}>
                          Cancel Stocks Order
                        </Button>
                      </Popconfirm>
                    </Col>

                    <Col>
                      <Popconfirm
                        title="Confirm Dispatch"
                        description="Are you sure you want to dispatch these initial stocks?"
                        onConfirm={() =>
                          handleDispatchStocks({
                            status: "in-transit",
                            productStocks: data.productStocks,
                          })
                        }
                        okText="Yes"
                        cancelText="No"
                      >
                        <Button
                          type="primary"
                          style={{ background: "#16a34a" }}
                          icon={<SendOutlined />}
                        >
                          Dispatch
                        </Button>
                      </Popconfirm>
                    </Col>
                  </>
                )}
                {data?.stockIn?.status === "in-transit" && (
                  <Col>
                    <Popconfirm
                      title="Mark as Delivered"
                      description="Are you sure you want to mark this stock as delivered?"
                      onConfirm={() =>
                        handleMarkDelivered(
                          {
                            status: "delivered",
                            productStocks: data.productStocks,
                          },
                          form.getFieldValue("items")
                        )
                      }
                      okText="Yes"
                      cancelText="No"
                    >
                      <Button type="primary">Mark as Delivered</Button>
                    </Popconfirm>
                  </Col>
                )}
              </Row>
            </Form>
          )}
        </Card>
      )}
    </>
  );
};

export default StocksEdit;
