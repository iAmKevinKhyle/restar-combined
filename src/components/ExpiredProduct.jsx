import { Alert, Card, List, Skeleton, Tag, theme } from "antd";
import { WarningOutlined } from "@ant-design/icons";
import { useMemo } from "react";

const ExpiredProduct = ({ data, loading, error }) => {
  const {
    token: { colorError },
  } = theme.useToken();

  const now = useMemo(() => new Date(), []);

  const expiredItems = useMemo(() => {
    if (!data) return [];
    return data.filter((p) => {
      if (!p.expiry_date) return false;
      const expiry = new Date(p.expiry_date);
      const diffDays = Math.ceil((expiry - now) / (1000 * 60 * 60 * 24));
      return diffDays <= 0;
    });
  }, [data, now]);

  if (loading)
    return <Skeleton.Node style={{ width: "100%", height: 300 }} active />;
  if (error) return <Alert message={error.message} type="error" />;

  return (
    <Card
      title={
        <>
          <WarningOutlined style={{ color: colorError }} /> Expired Product (Top 5)
        </>
      }
      variant="bordered"
      className="rounded-2xl shadow-md"
    >
      <List
        dataSource={expiredItems}
        renderItem={(item) => {
          return (
            <List.Item>
              <span>{item.name}</span>
              <Tag color={colorError}>Expired</Tag>
            </List.Item>
          );
        }}
        locale={{ emptyText: "No items expired" }}
      />
    </Card>
  );
};

export default ExpiredProduct;
