import { Table, Button, Space, Tag } from "antd";
import { EditOutlined, EyeOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import { usePermission } from "./../../hooks/usePermission";

const StocksTable = ({
  data,
  pagination,
  setPagination,
  loading,
  handleTableChange,
  searchParams,
  setSearchParams,
  fetchData,
}) => {
  const navigate = useNavigate();
  const { check } = usePermission();
  const canView = check("stocks.view");
  const canEdit = check("stocks.edit");

  const columns = [
    {
      title: "Ref No.",
      dataIndex: "referenceNumber",
      key: "referenceNumber",
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: "Overall Cost",
      dataIndex: "overAllCost",
      key: "overAllCost",
      render: (cost) => `$${parseFloat(cost.$numberDecimal).toFixed(2)}`,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (s) => (
        <Tag
          color={
            s.toLowerCase() === "initial"
              ? "orange"
              : s.toLowerCase() === "in-transit"
              ? "blue"
              : s.toLowerCase() === "delivered"
              ? "green"
              : s.toLowerCase() === "cancelled"
              ? "red"
              : "default"
          }
        >
          {s.charAt(0).toUpperCase() + s.slice(1)}
        </Tag>
      ),
    },
    {
      title: "Created",
      dataIndex: "createdBy",
      key: "createdBy",
      render: (createdBy, record) => {
        return (
          <>
            <span>{createdBy?.fullName || "---"}</span>
            <br />
            <span>{dayjs(record?.createdAt).format("MM/DD/YYYY")}</span>
          </>
        );
      },
    },
    {
      title: "Updated",
      dataIndex: "updatedBy",
      key: "updatedBy",
      render: (updatedBy, record) => {
        return (
          <>
            <span>{updatedBy?.fullName || "---"}</span>
            <br />
            <span>{dayjs(record.updatedAt).format("MM/DD/YYYY")}</span>
          </>
        );
      },
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          {!canView ? (
            <Tag color="error">View Restricted</Tag>
          ) : (
            <Button
              icon={<EyeOutlined />}
              size="small"
              onClick={() => navigate(`/stocks/${record._id}/view`)}
              type="dashed"
            >
              View
            </Button>
          )}

          {["initial", "in-transit"].includes(record.status) && (
            <>
              {!canEdit ? (
                <Tag color="error">Edit Restricted</Tag>
              ) : (
                <Button
                  icon={<EditOutlined />}
                  size="small"
                  onClick={() => navigate(`/stocks/${record._id}/edit`)}
                >
                  Edit
                </Button>
              )}
            </>
          )}
        </Space>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={data}
      rowKey="referenceNumber"
      pagination={{
        ...pagination,
        showSizeChanger: true,
        pageSizeOptions: [
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "15",
          "20",
          "50",
          "100",
        ],
        onShowSizeChange: (current, size) => {
          setPagination({
            ...pagination,
            pageSize: size,
            current: 1,
          });

          setSearchParams({
            ...searchParams,
            page: 1,
            pageSize: size,
          });

          fetchData({ current: 1, pageSize: size });
        },
      }}
      loading={loading}
      onChange={handleTableChange}
      scroll={{ x: "max-content" }}
      className="whitespace-nowrap"
      size="large"
    />
  );
};

export default StocksTable;
