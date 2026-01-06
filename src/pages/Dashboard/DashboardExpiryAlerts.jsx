import { Card, Table, Tag, Tooltip, Empty } from "antd";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

const DashboardExpiryAlerts = ({ expiringProducts, expiredProducts }) => {
  const navigate = useNavigate();
  const columns = [
    {
      title: "Product",
      dataIndex: "productName",
      key: "productName",
      ellipsis: true,
      render: (text, record) => (
        <Tooltip title="Click to view">
          <span
            className="cursor-pointer hover:underline"
            onClick={() => {
                navigate(`/stocks/inventory/${record.productId}/view`);
                // navigate(`/stocks/${record.stockInsId}/view`);
            }}
          >
            {text}
          </span>
        </Tooltip>
      ),
    },
    {   
      title: "Qty",
      dataIndex: "currentQuantity",
      key: "currentQuantity",
      width: 90,
      render: (qty) => <Tag color="blue">{qty}</Tag>,
    },
    {
      title: "Expiration",
      dataIndex: "expirationDate",
      key: "expirationDate",
      width: 140,
      render: (date) => (
        <Tag color="geekblue">{dayjs(date).format("MMM DD, YYYY")}</Tag>
      ),
    },
  ];

  return (
    <>
      {/* EXPIRING PRODUCTS */}
      <Card title="Expiring Soon" className="shadow mb-4">
        {expiringProducts.length === 0 ? (
          <Empty description="No expiring products" />
        ) : (
          <Table
            size="small"
            pagination={false}
            rowKey="_id"
            columns={columns}
            dataSource={expiringProducts}
          />
        )}
      </Card>

      {/* EXPIRED PRODUCTS */}
      <Card title="Expired Products" className="shadow">
        {expiredProducts.length === 0 ? (
          <Empty description="No expired products" />
        ) : (
          <Table
            size="small"
            pagination={false}
            rowKey="_id"
            columns={columns}
            dataSource={expiredProducts}
          />
        )}
      </Card>
    </>
  );
};

export default DashboardExpiryAlerts;
