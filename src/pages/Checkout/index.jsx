import React, { useEffect, useState, useCallback } from "react";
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
  theme,
  Popconfirm,
  List,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useProducts } from "../../hooks/useProducts";
import { completeSales } from "../../api/salesHandler";
import PrintReceiptModal from "./PrintReceiptModal";
// import FloatingDraggableScannerTester from "./FloatingDraggableScannerTester";
import useBarcodeScanner from "../../hooks/useBarcodeScanner";
import usePrintReceipt from "../../hooks/usePrintReceipt";

const { Option } = Select;

const CheckoutPage = () => {
  const [form] = Form.useForm();
  const { products } = useProducts();
  const { message } = App.useApp();
  const [items, setItems] = useState([]);
  const [overAllCost, setOverAllCost] = useState(0);
  const [amountPaid, setAmountPaid] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [scanEnabled] = useState(true);
  const [invoiceId, setInvoiceId] = useState(null);
  const { printReceipt } = usePrintReceipt(invoiceId);
  // let customerWindow = null;

  const {
    token: { colorBgBase },
  } = theme.useToken();

  const handleCheckout = async (values) => {
    try {
      const newOrder = {
        amountPaid: values.amountPaid,
        cart: values.items.map((item) => {
          return {
            productId: item.productId,
            quantity: item.quantity,
          };
        }),
      };

      // console.log(newOrder);

      const res = await completeSales(newOrder);

      if (!res.success) {
        throw new Error(res.message || "Checkout went wrong!");
      }

      setInvoiceId(res.data._id);

      message.success(res.message || "Checkout Completed Successfully!");
      setShowModal(true);
    } catch (error) {
      message.error(error.message);
    }
  };

  const calculateOverallCost = useCallback(
    (selectedItems) => {
      const total = selectedItems.reduce((acc, item) => {
        const product = items.find((p) => p._id === item.productId);

        const itemCost =
          product && product.currentPrice
            ? parseFloat(product.currentPrice) * item.quantity
            : 0;

        return acc + itemCost;
      }, 0);

      setOverAllCost(total);
    },
    [items]
  );

  const onPrint = () => {
    printReceipt();

    setShowModal(false);
    clearCheckoutForm();
  };

  const onCancel = () => {
    setShowModal(false);
    clearCheckoutForm();
  };

  // const onShare = () => {
  //   const url = "/restar/receipt/share";

  //   if (!customerWindow || customerWindow.closed) {
  //     customerWindow = window.open(
  //       url,
  //       "customerScreen",
  //       "width=800,height=600"
  //     );
  //   }

  //   // Wait for "READY" from customer screen
  //   const listener = (event) => {
  //     if (event.data.type === "READY") {
  //       console.log("Customer screen ready! Sending QR…");

  //       customerWindow.postMessage({ type: "SHOW_RECEIPT", invoiceId }, "*");

  //       window.removeEventListener("message", listener);
  //     }
  //   };

  //   window.addEventListener("message", listener);

  //   setShowModal(false);
  //   clearCheckoutForm();
  // };

  const clearCheckoutForm = () => {
    form.resetFields();
    form.setFieldsValue({ items: [] });
    setOverAllCost(0);
    setAmountPaid(0);
    // setInvoiceId(null);
  };

  const handleBarcodeScanned = useCallback(
    (barcodeValue) => {
      const product = items.find((p) => p.barcode === barcodeValue);
      if (!product) {
        message.error(`Unknown barcode: ${barcodeValue}`);
        
        playBeepError();
        return;
      }

      playBeepSuccess();

      const currentItems = form.getFieldValue("items") || [];
      const index = currentItems.findIndex((i) => i.productId === product._id);

      if (index !== -1) {
        currentItems[index].quantity += 1;
      } else {
        currentItems.push({
          productId: product._id,
          name: product.productName,
          barcode: product.barcode,
          quantity: 1,
        });
      }

      // Update form fields
      form.setFieldsValue({ items: currentItems });

      // Recalculate cost
      calculateOverallCost(currentItems);

      message.success(`Scanned: ${product.productName}`);
    },
    [items, form, message,calculateOverallCost]
  );

  const playBeepSuccess = () => {
    // const audio = new Audio("/sounds/beep-success.mp3");
    // audio.play();
  };

  const playBeepError = () => {
    // const audio = new Audio("/sounds/beep-error.mp3");
    // audio.play();
  };

  useBarcodeScanner((code) => {
    if (!scanEnabled) return;
    handleBarcodeScanned(code);
  });

  // useEffect(() => {
  //   let buffer = "";
  //   let lastTime = Date.now();

  //   const input = document.getElementById("barcodeInput");
  //   if (input) input.focus();

  //   const handleKeyPress = (e) => {
  //     if (!scanEnabled) return;
  //     const now = Date.now();

  //     // Speed detection to differentiate manual typing
  //     if (now - lastTime > 50) {
  //       buffer = ""; // reset if too slow
  //     }

  //     lastTime = now;

  //     if (e.key === "Enter") {
  //       if (buffer.length > 0) {
  //         handleBarcodeScanned(buffer.trim());
  //       }
  //       buffer = "";
  //       return;
  //     }

  //     // Accept only numbers and letters (most scanners)
  //     if (/^[a-zA-Z0-9]$/.test(e.key)) {
  //       buffer += e.key;
  //     }

  //     // Always refocus hidden input
  //     if (input) input.focus();
  //   };

  //   document.addEventListener("keydown", handleKeyPress);

  //   return () => {
  //     document.removeEventListener("keydown", handleKeyPress);
  //   };
  // }, [scanEnabled, items, handleBarcodeScanned]);

  useEffect(() => {
    setItems(products);
  }, [products]);

  return (
    <div className="p-6 min-h-full" style={{ backgroundColor: colorBgBase }}>
      <Card title={"Checkout"} className="mx-auto shadow-md">
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCheckout}
          initialValues={{ products: [] }}
        >
          {/* Products List */}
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
                          name={[field.name, "productId"]}
                          rules={[
                            { required: true, message: "Select an item" },
                          ]}
                          style={{ marginBottom: 0 }}
                        >
                          <Select
                            placeholder="Select item"
                            showSearch
                            optionFilterProp="children"
                            value={form.getFieldValue([
                              "items",
                              field.name,
                              "productId",
                            ])}
                            onSelect={(value) => {
                              const selectedProduct = items.find(
                                (p) => p._id === value
                              );
                              const currentItems =
                                form.getFieldValue("items") || [];
                              currentItems[field.name] = {
                                ...currentItems[field.name],
                                productId: selectedProduct._id,
                                name: selectedProduct.productName,
                                barcode: selectedProduct.barcode,
                                quantity:
                                  currentItems[field.name]?.quantity || 1,
                              };
                              form.setFieldsValue({ items: currentItems });
                              calculateOverallCost(currentItems);
                            }}
                          >
                            {items.map((p) => (
                              <Option key={p._id} value={p._id}>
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

          <Divider />

          {/* Amount Paid */}
          <Form.Item
            label="Amount Paid"
            name="amountPaid"
            rules={[
              { required: true, message: "Enter amount paid" },
              () => ({
                validator(_, value) {
                  if (!value || value >= overAllCost) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error(
                      "Amount paid must be equal or higher than total cost"
                    )
                  );
                },
              }),
            ]}
          >
            <InputNumber
              min={0}
              step={1}
              style={{ width: "100%" }}
              placeholder="Enter amount paid"
              onChange={(value) => {
                setAmountPaid(value || 0);
              }}
            />
          </Form.Item>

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
                      product && product.currentPrice
                        ? parseFloat(product.currentPrice) +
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
                      product && product.currentPrice
                        ? parseFloat(product.currentPrice) * item.quantity
                        : 0;
                    return itemCost.toFixed(2);
                  })()}
                </span>
              </List.Item>
            )}
            footer={
              <div className="flex flex-col gap-2">
                <div className="flex justify-between">
                  <span>Overall Cost:</span>
                  <span>₱{overAllCost.toFixed(2)}</span>
                </div>

                {/* Auto-updating: Amount Paid */}
                <div className="flex justify-between">
                  <span>Amount Paid:</span>
                  <span>
                    ₱
                    {(() => {
                      const paid = amountPaid || 0;
                      return Number(paid).toFixed(2);
                    })()}
                  </span>
                </div>

                {/* Auto-updating: Change */}
                <div className="flex justify-between font-semibold">
                  <span>Change:</span>
                  <span>
                    ₱
                    {(() => {
                      const paid = amountPaid || 0;
                      const change = paid - overAllCost;
                      return change > 0 ? change.toFixed(2) : "0.00";
                    })()}
                  </span>
                </div>
              </div>
            }
          />

          <Divider />

          {/* Submit */}
          <br />
          <Form.Item>
            <div className="flex gap-2 justify-end">
              {/* Open QR Receipt Window Sharer */}
              {/* <Button
                type="dashed"
                onClick={() => {
                  const url = "/restar/receipt/share";

                  if (!customerWindow || customerWindow.closed) {
                    customerWindow = window.open(
                      url,
                      "customerScreen",
                      "width=800,height=600"
                    );
                  }
                }}
              >
                Open E-Receipt Share Window
              </Button> */}

              {/* Place Order */}
              <Popconfirm
                title="Are you sure you want to confirm this order?"
                okText="Yes"
                cancelText="No"
                onConfirm={() => form.submit()}
                placement="topRight"
              >
                <Button type="primary">Complete Checkout</Button>
              </Popconfirm>
            </div>
          </Form.Item>
        </Form>

        {showModal && (
          <PrintReceiptModal
            open={showModal}
            onPrint={onPrint}
            onCancel={onCancel}
          />
        )}

        {/* <FloatingDraggableScannerTester
          onScan={(code) => {
            // console.log("SCANNED:", code);
            handleBarcodeScanned(code);
          }}
        /> */}
      </Card>
    </div>
  );
};

export default CheckoutPage;
