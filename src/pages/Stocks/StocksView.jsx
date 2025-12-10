import {
  Card,
  Descriptions,
  Tag,
  Skeleton,
  Button,
  App,
  Empty,
} from "antd";
import { useFetch } from "../../hooks/useFetch";
import { useNavigate, useParams } from "react-router-dom";
import { getStock } from "../../api/stocksHandler";
import PageHeader from "../../components/PageHeader";
import { useEffect } from "react";
import dayjs from "dayjs";
import { EditOutlined } from "@ant-design/icons";
import StocksProductTable from "./StocksProductsTable";
import { usePermission } from "../../hooks/usePermission";

const StocksView = () => {
  const { id } = useParams();
  const { message } = App.useApp();
  const navigate = useNavigate();
  const { check } = usePermission();
  const canEdit = check("stocks.edit");

  const { data, loading, error } = useFetch(getStock, { id });

  useEffect(() => {
    if (data) {
      message.success("Stock data loaded successfully");
    }
  }, [data, message]);

  if (loading)
    return (
      <>
        <PageHeader title={"View Stocks"} showBack />
        <Skeleton.Node className="min-w-full min-h-[400px]" active />
      </>
    );

  if (error)
    return (
      <>
        <PageHeader title={"View Stocks"} showBack />
        <Empty description={error.message} />
      </>
    );

  return (
    <>
      <PageHeader title={"View Stocks"} showBack />

      <Card
        title={`Stocks Details: ${data?.stockIn?.referenceNumber}`}
        className="mx-auto shadow-md"
        extra={
          <>
            {(data?.stockIn?.status === "in-transit" ||
              data?.stockIn?.status === "initial") && canEdit && (
              <Button
                type="default"
                icon={<EditOutlined />}
                onClick={() => navigate(`/stocks/${data.stockIn._id}/edit`)}
              >
                Edit
              </Button>
            )}
          </>
        }
      >
        <Descriptions bordered column={1} size="middle">
          <Descriptions.Item label="Ref No.">
            {data?.stockIn?.referenceNumber}
          </Descriptions.Item>

          <Descriptions.Item label="Status">
            <Tag
              color={
                data?.stockIn?.status === "initial"
                  ? "volcano"
                  : data?.stockIn?.status === "intransit"
                  ? "blue"
                  : data?.stockIn?.status === "cancelled"
                  ? "red"
                  : "green"
              }
            >
              {data?.stockIn?.status?.toUpperCase()}
            </Tag>
          </Descriptions.Item>

          {/* <Descriptions.Item label="Items">
            <List
              size="small"
              dataSource={data?.productStocks || []}
              renderItem={(item) => (
                <List.Item>
                  {console.log(item)
                  }
                  <b>{item.productId?.productName}</b> — Qty: {item.quantity} —
                  Cost: ₱
                  {Number(
                    item.productCostId?.productCost?.$numberDecimal
                  ).toFixed(2)}
                </List.Item>
              )}
            />
          </Descriptions.Item> */}

          <Descriptions.Item label="Overall Cost">
            ₱
            {Number(data?.stockIn?.overAllCost?.$numberDecimal || 0).toFixed(2)}
          </Descriptions.Item>
          <Descriptions.Item label="Created">
            {data?.stockIn?.createdBy?.fullName || "---"}
            <br />
            {dayjs(data?.stockIn?.createdAt).format("MM/DD/YYYY") || "---"}
          </Descriptions.Item>
          <Descriptions.Item label="Updated ">
            {data?.stockIn?.updatedBy?.fullName || "---"}
            <br />
            {dayjs(data?.stockIn?.updatedAt).format("MM/DD/YYYY") || "---"}
          </Descriptions.Item>
        </Descriptions>

        <br />
        <h3 className="mb-2 font-semibold text-lg">Items</h3>
        <StocksProductTable data={data?.productStocks} />
      </Card>
    </>
  );
};

export default StocksView;
