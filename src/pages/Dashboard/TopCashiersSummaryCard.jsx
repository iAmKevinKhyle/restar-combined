// TopCashiersSummaryCard.jsx
import React from "react";
import { Card, List, Typography, Progress, Avatar, Spin, Empty } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useFetch } from "../../hooks/useFetch";
import { getTopCashierByTransaction } from "../../api/statsHandler";

const { Title, Text } = Typography;

const TopCashiersSummaryCard = () => {
  const { data, loading, error } = useFetch(getTopCashierByTransaction);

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

  const listData = data?.data || [];
  
  const maxTransactions =
    listData.length > 0
      ? Math.max(...listData.map((item) => item.transactionCount))
      : 0;

  return (
    <Card
      title={
        <span className="flex items-center gap-2">
          <UserOutlined />
          Top Cashiers
        </span>
      }
      className="w-full shadow-sm rounded-xl"
    >
      <List
        itemLayout="horizontal"
        dataSource={listData}
        renderItem={(item) => (
          <List.Item>
            <List.Item.Meta
              avatar={<Avatar icon={<UserOutlined />} />}
              title={<Text strong>{item.cashierName}</Text>}
              description={
                <div className="space-y-1">
                  <Text type="secondary">
                    Transactions: {item.transactionCount}
                  </Text>

                  <Progress
                    percent={
                      maxTransactions
                        ? (item.transactionCount / maxTransactions) * 100
                        : 0
                    }
                    size="small"
                    showInfo={false}
                    strokeColor="#52c41a"
                  />

                  <Text type="secondary" style={{ fontSize: "12px" }}>
                    Total Earned: ₱
                    {Number(item.totalEarned?.$numberDecimal || 0).toFixed(2)}
                  </Text>
                </div>
              }
            />
          </List.Item>
        )}
      />
    </Card>
  );
};

export default TopCashiersSummaryCard;
