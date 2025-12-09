import { Route, Routes } from "react-router-dom";
import { theme } from "antd";
import NotFound from "../../NotFound";
import SalesList from "./SalesList";
import SalesView from "./SalesView";

const Sales = () => {
  const {
    token: { colorBgBase },
  } = theme.useToken();

  return (
    <div
      className="p-6 min-h-full"
      style={{ backgroundColor: colorBgBase }}
    >
      <Routes>
        <Route index element={<SalesList />} />

        <Route path=":id/view" element={<SalesView />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default Sales;
