import { Table, Button, Space, Tag } from "antd";
import {
  EyeOutlined,
  // PrinterOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
// import ReceiptPrintButton from "./ReceiptPrintButton";
import dayjs from "dayjs";

const ReceiptTable = ({
  data,
  pagination,
  loading,
  handleTableChange,
  // Removed props: setPagination, searchParams, setSearchParams, fetchData
}) => {
  const navigate = useNavigate();
  const columns = [
    {
      title: "Receipt No.",
      dataIndex: "invoiceNumber",
      key: "invoiceNumber",
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: "Total Amount",
      dataIndex: "totalAmount",
      key: "totalAmount",
      // Assumes the local data structure for amount is still { $numberDecimal: "XX" }
      render: (amt) => `₱${amt?.$numberDecimal || '0.00'}` 
    },
    {
      title: "Total Cost",
      dataIndex: "totalCost",
      key: "totalCost",
      // Assumes the local data structure for cost is still { $numberDecimal: "XX" }
      render: (amt) => `₱${amt?.$numberDecimal || '0.00'}`
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (text) => <Tag color="success" className="capitalize">{text}</Tag>
    },
    {
      title: "Payment Method",
      dataIndex: "paymentMethod",
      key: "paymentMethod",
      render: (value) => <Tag color="gold" className="capitalize">{value}</Tag>
    },
    {
      title: "Created",
      dataIndex: "createdBy",
      key: "createdBy",
      render: (createdBy, record) => {
        return (
          <>
            <span>{createdBy?.fullName || 'N/A'}</span><br />
            <span>{dayjs(record.createdAt).format("MM/DD/YYYY")}</span>
          </>
        )
      }
    },
    {
      title: "Updated",
      dataIndex: "updatedBy",
      key: "updatedBy",
      render: (updatedBy, record) => {
        return (
          <>
            <span>{updatedBy?.fullName || 'N/A'}</span><br />
            <span>{dayjs(record.updatedAt).format("MM/DD/YYYY")}</span>
          </>
        )
      }
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            icon={<EyeOutlined />}
            size="small"
            onClick={() => navigate(`/receipt/${record._id}/view`)}
            type="dashed"
          >
            View
          </Button>

          {/* <ReceiptPrintButton
            id={record._id}
            title="Print"
            variant="outlined "
            icon={<PrinterOutlined />}
            size="small"
          /> */}
        </Space>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={data}
      rowKey="_id"
      pagination={{
        ...pagination,
        showSizeChanger: true,
        pageSizeOptions: [
          // Simplified pageSizeOptions to a cleaner set
          "6", "10", "15", "20", "50", "100",
        ],
        
        // Removed custom onShowSizeChange handler. 
        // The main onChange={handleTableChange} now handles all pagination changes 
        // (page number and size) by sending the new pagination object to the parent.
      }}
      loading={loading}
      onChange={handleTableChange} // Propagates all pagination changes (page/size) to parent
      scroll={{ x: "max-content" }}
      className="whitespace-nowrap"
      size="large"
    />
  );
};

export default ReceiptTable;