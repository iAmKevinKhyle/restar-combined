import { Button, Table, Tag } from "antd";
import dayjs from "dayjs";
import UpdatePriceButton from "./UpdatePriceButton";
import { usePermission } from "./../../hooks/usePermission";

const PriceTable = ({ title, data, type, product, onUpdate }) => {
  const { check } = usePermission();
  const canUpdatePrice = check("products.update_price");

  const productPriceColumns = [
    {
      title: "Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (value) => {
        return dayjs(value).format("YYYY-MM-DD");
      },
    },
    {
      title: "Price",
      dataIndex: "productPrice",
      key: "productPrice",
      render: (value) => {
        return value?.$numberDecimal || 0;
      },
    },
    {
      title: "Status",
      dataIndex: "priceStatus",
      key: "priceStatus",
      render: (value) => {
        return (
          <Tag
            color={value === "active" ? "green" : "volcano"}
            className="capitalize"
          >
            {value}
          </Tag>
        );
      },
    },
  ];
  const productCostColumns = [
    {
      title: "Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (value) => {
        return dayjs(value).format("YYYY-MM-DD");
      },
    },
    {
      title: "Price",
      dataIndex: "productCost",
      key: "productCost",
      render: (value) => {
        return value?.$numberDecimal || 0;
      },
    },
    {
      title: "Status",
      dataIndex: "costStatus",
      key: "costStatus",
      render: (value) => {
        return (
          <Tag
            color={value === "active" ? "green" : "volcano"}
            className="capitalize"
          >
            {value}
          </Tag>
        );
      },
    },
  ];

  return (
    <Table
      columns={type === "cpd" ? productCostColumns : productPriceColumns}
      dataSource={data}
      rowKey="_id"
      scroll={{ x: "max-content" }}
      className="whitespace-nowrap"
      size="large"
      title={() => {
        return (
          <div className="flex justify-between align-middle">
            <span>{title}</span>
            {canUpdatePrice && (
              <UpdatePriceButton
                product={product}
                onUpdate={onUpdate}
                type={type}
                title={
                  type === "cpd" ? "Update Cost Price" : "Update Selling Price"
                }
              />
            )}
          </div>
        );
      }}
      bordered
      pagination={{
        pageSize: 5,
      }}
    />
  );
};

export default PriceTable;
