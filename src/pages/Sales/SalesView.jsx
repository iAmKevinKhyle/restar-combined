import {
  Card,
  Descriptions,
  Tag,
  Skeleton,
  Typography,
  Table,
  Empty,
} from "antd";
import { PrinterOutlined } from "@ant-design/icons";
import { useFetch } from "../../hooks/useFetch";
import { useParams } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import { getSales } from "../../api/salesHandler";
import dayjs from "dayjs";
import ReceiptPrintButton from "./ReceiptPrintButton";
import ReturnRefundComponent from "./ReturnRefundComponent";
import { useRefresh } from "../../hooks/useRefresh";
import { useAuth } from "../../context/AuthContext";
import { usePermission } from "./../../hooks/usePermission";

const { Text } = Typography;

const SalesView = () => {
  const { id } = useParams();
  const { refresh, key } = useRefresh();
  const { data, loading, error } = useFetch(getSales, { id, key });
  const { user } = useAuth();
  const { check } = usePermission();
  const canPrintReceipt = check("sales.print_receipt");
  const canRefundItems = check("sales.refund_items");

  if (loading)
    return (
      <>
        <PageHeader title={"View Sales"} showBack />
        <Skeleton.Node className="min-w-full min-h-[400px]" active />
      </>
    );

  if (error)
    return (
      <>
        <PageHeader title={"View Sales"} showBack />
        <Empty description={error.message} />
      </>
    );

  return (
    <>
      <PageHeader title={"View Sales"} showBack />

      <Card
        title={`Sales Details: ${data?.data?.invoiceNumber}`}
        className="mx-auto shadow-md"
        extra={
          canPrintReceipt && (
            <ReceiptPrintButton
              id={id}
              title="Print"
              variant="outlined"
              icon={<PrinterOutlined />}
              size="small"
            />
          )
        }
      >
        <Descriptions bordered column={1} size="middle">
          <Descriptions.Item label="Invoice Number">
            {data?.data?.invoiceNumber}
          </Descriptions.Item>

          <Descriptions.Item label="Date">
            {new Date(data?.data?.createdAt).toLocaleString()}
          </Descriptions.Item>

          <Descriptions.Item label="Created By">
            {data?.data?.createdBy?.fullName}
          </Descriptions.Item>

          <Descriptions.Item label="Payment Method">
            <Tag color="blue">{data?.data?.paymentMethod?.toUpperCase()}</Tag>
          </Descriptions.Item>

          <Descriptions.Item label="Status">
            <Tag
              color={data?.data?.status === "completed" ? "green" : "volcano"}
              className="capitalize"
            >
              {data?.data?.status}
            </Tag>
          </Descriptions.Item>

          <Descriptions.Item label="Actual Cost">
            ₱{parseFloat(data?.data?.totalCost.$numberDecimal).toFixed(2)}
          </Descriptions.Item>

          <Descriptions.Item label="Selling Amount">
            <Text strong style={{ fontSize: "1.25rem" }}>
              ₱{parseFloat(data?.data?.totalAmount.$numberDecimal).toFixed(2)}
            </Text>
          </Descriptions.Item>

          <Descriptions.Item label="Amount Paid">
            ₱
            {data?.data?.amountPaid
              ? parseFloat(data?.data?.amountPaid?.$numberDecimal)?.toFixed(2)
              : "0"}
          </Descriptions.Item>

          <Descriptions.Item label="Change Due">
            ₱
            {data?.data?.amountPaid
              ? parseFloat(data?.data?.changeDue?.$numberDecimal)?.toFixed(2)
              : "0"}
          </Descriptions.Item>
        </Descriptions>

        <br />
        <div className="mb-2 flex justify-between items-center">
          <h3 className="font-semibold text-lg">Items</h3>
        </div>
        <Table
          bordered
          pagination={false}
          dataSource={data?.data?.items || []}
          rowKey="_id"
          columns={[
            {
              title: "Product",
              dataIndex: "productName",
              key: "productName",
              ellipsis: true,
            },
            {
              title: "Qty",
              dataIndex: "quantitySold",
              key: "quantitySold",
              width: 80,
            },
            {
              title: "Status",
              dataIndex: "status",
              key: "status",
              render: (text) => (
                <Tag
                  color={text === "sold" ? "green" : "volcano"}
                  className="capitalize"
                >
                  {text}
                </Tag>
              ),
            },
            {
              title: "Price (₱)",
              dataIndex: "priceAtSale",
              key: "priceAtSale",
              width: 120,
              render: (val) => parseFloat(val.$numberDecimal).toFixed(2),
            },
            {
              title: "Total (₱)",
              key: "total",
              width: 130,
              render: (_, row) =>
                (
                  parseFloat(row.priceAtSale.$numberDecimal) * row.quantitySold
                ).toFixed(2),
            },
            {
              title: "Expiration",
              dataIndex: "expirationDate",
              key: "expirationDate",
              width: 150,
              render: (date) =>
                date ? dayjs(date).format("MMM DD, YYYY") : "—",
            },
            ...(["manager", "admin"].includes(user?.role)
              ? [
                  {
                    title: "Actions",
                    key: "actions",
                    width: 150,
                    render: (_, record) => {
                      return !canRefundItems ? (
                        <Tag color="error" className="capitalize">
                          Action Restricted
                        </Tag>
                      ) : record.status === "returned" ? (
                        <Tag color="orange" className="capitalize">
                          Already Returned
                        </Tag>
                      ) : (
                        <ReturnRefundComponent
                          name={record.productName}
                          id={record._id}
                          refresh={refresh}
                        />
                      );
                    },
                  },
                ]
              : []),
          ]}
          scroll={{ x: "max-content" }}
          className="whitespace-nowrap"
        />
      </Card>
    </>
  );
};

export default SalesView;
