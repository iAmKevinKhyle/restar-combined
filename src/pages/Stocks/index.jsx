import { Navigate, Route, Routes } from "react-router-dom";
import { theme } from "antd";
import NotFound from "../../NotFound";
import StocksCreate from "./StocksCreate";
import StocksInitial from "./StocksInitial";
import StocksDelivered from "./StocksDelivered";
import StocksInTransit from "./StocksInTransit";
import StocksView from "./StocksView";
import StocksEdit from "./StocksEdit";
import StocksCancelled from "./StocksCancelled";
import StocksInventory from "./StocksInventory";
import StocksInventoryView from "./StocksInventoryView";

const Stocks = () => {
  const {
    token: { colorBgBase },
  } = theme.useToken();

  return (
    <div
      className="p-6 min-h-full"
      style={{ backgroundColor: colorBgBase }}
    >
      <Routes>
        <Route index element={<Navigate to={"initial"} />} />
        <Route path="inventory" element={<StocksInventory />} />
        <Route path="add" element={<StocksCreate />} />
        <Route path="initial" element={<StocksInitial />} />
        <Route path="in-transit" element={<StocksInTransit />} />
        <Route path="delivered" element={<StocksDelivered />} />
        <Route path="cancelled" element={<StocksCancelled />} />

        <Route path=":id/view" element={<StocksView />} />
        <Route path="inventory/:id/view" element={<StocksInventoryView />} />
        <Route path=":id/edit" element={<StocksEdit />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default Stocks;
