import {
  App,
  Button,
  Card,
  Descriptions,
  Empty,
  Popconfirm,
  Select,
  Skeleton,
  Table,
  Tag,
} from "antd";
import dayjs from "dayjs";
import {
  getStockBatchesByStatus,
  getStocksInventory,
  pullOutStockBatches,
} from "../../api/stocksHandler";
import { useFetch } from "../../hooks/useFetch";
import { useParams } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import { useEffect, useState } from "react";
import { useRefresh } from "../../hooks/useRefresh";
import { usePermission } from "../../hooks/usePermission";

const StocksInventoryView = () => {
  const { id } = useParams();
  const { key, refresh } = useRefresh();
  const { data, loading, error } = useFetch(getStocksInventory, { id, key });
  const [stockBatchesData, setStockBatchesData] = useState([]);
  const { message } = App.useApp();
  const { check } = usePermission();
  const canPullOut = check("stocks.pullout");

  console.log(canPullOut);

  const handlePullOut = async (stockBatches) => {
    // console.log(stockBatches._id);

    try {
      const res = await pullOutStockBatches({ id: stockBatches._id });

      // if (!res.success) {
      //   throw new Error("Cannot found stock batches to pull");
      // }

      refresh();
      message.success(res.message || "Stock batches pulled successfully!");
    } catch (error) {
      message.error(error.message);
    }
  };

  const handleStockBatchesStatusChange = async (value = "all") => {
    try {
      const res = await getStockBatchesByStatus({ id, status: value });

      if (!res.success) {
        throw new Error("Cannot found stock batches");
      }

      message.success(res.message || "Stock batches retrieved!");
      setStockBatchesData(res.data);
    } catch (error) {
      message.error(error.message);
    }
  };

  useEffect(() => {
    if (data) {
      message.success("Stock details loaded successfully");

      handleStockBatchesStatusChange();
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, message]);

  if (loading)
    return (
      <>
        <PageHeader title={"View Inventory Stocks"} showBack />
        <Skeleton.Node className="min-w-full min-h-[400px]" active />
      </>
    );

  if (error)
    return (
      <>
        <PageHeader title={"View Inventory Stocks"} showBack />
        <Empty description={error.message} />
      </>
    );

  const columns = [
    {
      title: "Source Ref",
      dataIndex: ["stockInId", "referenceNumber"],
      key: "sourceRef",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "delivered" ? "green" : "volcano"}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: "Original Qty",
      dataIndex: "quantity",
      key: "quantity",
    },
    {
      title: "Current Qty",
      dataIndex: "currentQuantity",
      key: "currentQuantity",
    },
    {
      title: "Expiration Date",
      dataIndex: "expirationDate",
      key: "expirationDate",
      render: (date) => (date ? dayjs(date).format("MMM DD, YYYY") : "—"),
    },
    {
      title: "Date Received",
      dataIndex: "dateReceived",
      key: "dateReceived",
      render: (date) => dayjs(date).format("MMM DD, YYYY - hh:mm A"),
    },
    {
      title: "Created At",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => dayjs(date).format("MMM DD, YYYY - hh:mm A"),
    },
    {
      title: "Actions",
      render: (stockBatches, row) => {
        return (
          <>
            {!canPullOut ? (
              <Tag color="error">Action Restricted</Tag>
            ) : row?.status !== "pull-out" ? (
              <Popconfirm
                title="Pull out stocks?"
                description="Are you sure you want to pull out these stocks?"
                okText="Yes"
                cancelText="No"
                onConfirm={() => handlePullOut(stockBatches)}
              >
                <Button danger>Pull Out</Button>
              </Popconfirm>
            ) : (
              <Tag color="orange">Already Pull-out</Tag>
            )}
          </>
        );
      },
    },
  ];

  return (
    <>
      <PageHeader title={"View Inventory Stocks"} showBack />
      <Card title="Product Inventory Details" className="shadow-md">
        {/* Product Info */}
        <Descriptions
          bordered
          column={1}
          styles={{ label: { fontWeight: "bold", width: "200px" } }}
        >
          <Descriptions.Item label="Barcode">
            {data.data.barcode}
          </Descriptions.Item>

          <Descriptions.Item label="Product Name">
            {data.data.productName}
          </Descriptions.Item>

          <Descriptions.Item label="Category">
            {data.data.category}
          </Descriptions.Item>

          <Descriptions.Item label="Description">
            {data.data.description}
          </Descriptions.Item>

          <Descriptions.Item label="Total Stock Available">
            <Tag color="blue" style={{ fontSize: "14px", padding: "4px 10px" }}>
              {data.data.totalQuantity}
            </Tag>
          </Descriptions.Item>
        </Descriptions>

        {/* Stock Batch Table */}
        <br />
        <div className="mb-2 flex justify-between items-center">
          <h3 className="font-semibold text-lg">Stock Batches</h3>

          <Select
            defaultValue="all"
            style={{ width: 150 }}
            options={[
              { value: "all", label: "All" },
              { value: "pull-out", label: "Pull-out" },
              { value: "delivered", label: "Delivered" },
            ]}
            onChange={(value) => {
              handleStockBatchesStatusChange(value);
            }}
          />
        </div>
        <Table
          columns={columns}
          dataSource={stockBatchesData}
          rowKey="_id"
          scroll={{ x: "max-content" }}
          className="whitespace-nowrap"
          bordered
          pagination={{ pageSize: 5 }}
        />
      </Card>
    </>
  );
};

export default StocksInventoryView;
