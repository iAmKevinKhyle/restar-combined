// SummaryCards.jsx
import { Card } from "antd";
import {
  ShoppingCartOutlined,
  WarningOutlined,
  StopOutlined,
  BarChartOutlined,
  DeliveredProcedureOutlined,
  FileExclamationOutlined,
} from "@ant-design/icons";

const SummaryCards = ({
  productCount,
  delivered,
  cancelled,
  initial,
  lowStockCount,
  outOfStockCount,
  expiredProducts,
}) => {
  const items = [
    {
      label: "Total Products",
      value: productCount,
      icon: <ShoppingCartOutlined />,
    },
    {
      label: "Delivered Stocks",
      value: delivered,
      icon: <DeliveredProcedureOutlined />,
    },
    {
      label: "Cancelled Stocks",
      value: cancelled,
      icon: <FileExclamationOutlined />,
    },
    {
      label: "Initial Stock Entries",
      value: initial,
      icon: <BarChartOutlined />,
    },
    {
      label: "Low Stock",
      value: lowStockCount,
      icon: <WarningOutlined />,
      color: "#ffec3d",
    },
    {
      label: "Out of Stock",
      value: outOfStockCount,
      icon: <StopOutlined />,
      color: "#ff4d4f",
    },
    {
      label: "Expired Products",
      value: expiredProducts,
      icon: <FileExclamationOutlined />,
      color: "#cf1322",
    },
  ];

  return (
    <>
      {items.map((card, index) => (
        <Card key={index} className="shadow-md">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-400">{card.label}</p>
              <h2 className="text-2xl font-bold">{card.value}</h2>
            </div>
            <div className="text-4xl">{card.icon}</div>
          </div>
        </Card>
      ))}
    </>
  );
};

export default SummaryCards;
