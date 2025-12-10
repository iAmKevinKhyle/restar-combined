import { Modal } from "antd";
import { PrinterOutlined, FileTextOutlined } from "@ant-design/icons";

const PrintReceiptModal = ({ open, onPrint, onCancel }) => {
  return (
    <Modal
      open={open}
      title={
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <PrinterOutlined
            style={{
              fontSize: 28,
              color: "#1677ff",
            }}
          />
          <span style={{ fontSize: 20, fontWeight: 600 }}>
            Checkout Completed!
          </span>
        </div>
      }
      onOk={onPrint}
      onCancel={onCancel}
      okText="Print Receipt"
      // cancelText="Share E-Receipt"
      cancelText="Close"
      centered
      styles={{
        body: {
          paddingTop: 20,
          paddingBottom: 20,
          fontSize: 16,
        },
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          textAlign: "center",
          alignItems: "center"
        }}
      >
        <p style={{ fontSize: 16 }}>Do you want to a receipt?</p>

        <FileTextOutlined
          style={{
            fontSize: 42,
            color: "#1677ff",
            opacity: 0.85,
          }}
        />
      </div>
    </Modal>
  );
};

export default PrintReceiptModal;
