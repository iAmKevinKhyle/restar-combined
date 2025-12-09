import { Route, Routes } from "react-router-dom";
import { theme } from "antd";
import NotFound from "../../NotFound";
import ReceiptList from "./ReceiptList";
import ReceiptView from "./ReceiptView";

const Receipt = () => {
  const {
    token: { colorBgBase },
  } = theme.useToken();

  return (
    <div
      className="p-6 min-h-full"
      style={{ backgroundColor: colorBgBase }}
    >
      <Routes>
        <Route index element={<ReceiptList />} />

        <Route path=":id/view" element={<ReceiptView />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default Receipt;
