import { Card, Table, Tag, Tooltip } from "antd";
import { useNavigate } from "react-router-dom";

const DashboardTopAlerts = ({ stockAlert }) => {
  const navigate = useNavigate();

  const columns = [
    {
      title: "Product",
      dataIndex: "productName",
      key: "productName",
      width: "70%",
      ellipsis: true,
      render: (text, record) => (
        <Tooltip title="Click to view">

        <span
          className="cursor-pointer hover:underline"
          onClick={() => navigate(`/stocks/inventory/${record._id}/view`)}
          >
          {text}
        </span>
          </Tooltip>
      ),
    },
    {
      title: "Qty",
      dataIndex: "totalQuantity",
      key: "quantity",
      render: (_, record) => {
        const isOut = record.totalQuantity <= 0;
        const color = isOut ? "red" : "orange";

        return (
          <Tag color={color}>
            {record.totalQuantity}/{record.restockThreshold || "-"}
          </Tag>
        );
      },
    },
  ];

  return (
    <>
      {/* Low Stock */}
      <Card title="Low Stock Items" className="shadow mb-4">
        <Table
          size="small"
          pagination={false}
          rowKey="_id"
          columns={columns}
          dataSource={stockAlert.lowStockList || []}
        />
      </Card>

      {/* Out of Stock */}
      <Card title="Out of Stock Items" className="shadow">
        <Table
          size="small"
          pagination={false}
          rowKey="_id"
          columns={columns}
          dataSource={stockAlert.outOfStockList || []}
        />
      </Card>
    </>
  );
};

export default DashboardTopAlerts;
