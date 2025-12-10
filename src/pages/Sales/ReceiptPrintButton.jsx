import { Button, Popconfirm } from "antd";
import usePrintReceipt from "../../hooks/usePrintReceipt";

const ReceiptPrintButton = ({ id, title, color, variant, icon, size }) => {
  const { printReceipt, loading } = usePrintReceipt(id);

  return (
    <Popconfirm
      title="Print Receipt"
      description="Print this receipt in pdf?"
      onConfirm={printReceipt}
      onCancel={() => console.log("Print Canceled!")}
      okText="Yes"
      cancelText="Cancel"
      placement="topRight"
    >
      <Button color={color} variant={variant} icon={icon} size={size} disabled={loading}>
        {loading ? "Loading..." : title}
      </Button>
    </Popconfirm>
  );
};

export default ReceiptPrintButton;
