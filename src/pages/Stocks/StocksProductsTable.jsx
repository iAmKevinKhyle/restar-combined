import { Table, Tag } from "antd";
import dayjs from "dayjs";

const StocksProductTable = ({ data }) => {
  const columns = [
    {
      title: "Product Name",
      dataIndex: ["productId", "productName"],
      key: "productName",
      render: (name) => <b>{name}</b>,
    },
    {
      title: "Qty",
      dataIndex: "quantity",
      key: "quantity",
      width: 80,
    },
    {
      title: "Unit Cost (₱)",
      dataIndex: ["productCostId", "productCost", "$numberDecimal"],
      key: "unitCost",
      render: (val) => Number(val).toFixed(2),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color="blue" style={{ textTransform: "capitalize" }}>
          {status}
        </Tag>
      ),
    },
    {
      title: "Expiration",
      dataIndex: "expirationDate",
      key: "expirationDate",
      render: (date) =>
        date ? dayjs(date).format("MMM DD, YYYY") : <i>None</i>,
    },
    {
      title: "Date Added",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => dayjs(date).format("MMM DD, YYYY"),
    },
  ];

  return (
    <Table
      rowKey="_id"
      columns={columns}
      dataSource={data || []}
      scroll={{ x: "max-content" }}
      className="whitespace-nowrap"
      bordered
      pagination={{ pageSize: 5 }}
    />
  );
};

export default StocksProductTable;
