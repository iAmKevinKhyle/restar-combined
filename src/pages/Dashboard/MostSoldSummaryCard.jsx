// MostSoldSummaryCard.jsx
import React from "react";
import { Card, List, Typography, Empty, Spin, Progress } from "antd";
import { BarChartOutlined } from "@ant-design/icons";
import { useFetch } from "../../hooks/useFetch";
import { getMostSoldProducts } from "../../api/statsHandler";

const { Text } = Typography;

const MostSoldSummaryCard = () => {
  const { data, loading, error } = useFetch(getMostSoldProducts);

  if (loading)
    return (
      <Card className="w-full shadow-sm rounded-xl flex justify-center items-center">
        <Spin size="large" />
      </Card>
    );

  if (error)
    return (
      <Card className="w-full shadow-sm rounded-xl flex justify-center items-center">
        <Empty description={error.message} />
      </Card>
    );

  const list = data?.data || [];

  const maxSold = list.length > 0 ? Math.max(...list.map((p) => p.soldCount)) : 0;

  return (
    <Card
      className="w-full shadow-sm rounded-xl"
      title={
        <span className="flex items-center gap-2">
          <BarChartOutlined />
          Most Sold Products (7d)
        </span>
      }
    >
      {list.length === 0 ? (
        <Empty description="No sales data available" />
      ) : (
        <List
          itemLayout="vertical"
          dataSource={list}
          renderItem={(item) => (
            <List.Item>
              <div className="flex flex-col w-full">
                <div className="flex justify-between mb-1">
                  <Text strong>{item.productName}</Text>
                  <Text type="secondary">Sold: {item.soldCount}</Text>
                </div>

                <Progress
                  percent={maxSold ? (item.soldCount / maxSold) * 100 : 0}
                  showInfo={false}
                  strokeColor="#1677ff"
                  size="small"
                />

                <Text type="secondary" style={{ fontSize: 12 }}>
                  Subtotal: ₱
                  {Number(item.subtotal?.$numberDecimal || 0).toFixed(2)}
                </Text>
              </div>
            </List.Item>
          )}
        />
      )}
    </Card>
  );
};

export default MostSoldSummaryCard;
