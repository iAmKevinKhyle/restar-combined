import { Navigate, Route, Routes } from "react-router-dom";
import { theme } from "antd";
import ProtectedRoute from "../../components/ProtectedRoute";

import NotFound from "../../NotFound";
import StocksCreate from "./StocksCreate";
import StocksInitial from "./StocksInitial";
import StocksDelivered from "./StocksDelivered";
import StocksInTransit from "./StocksInTransit";
import StocksCancelled from "./StocksCancelled";
import StocksInventory from "./StocksInventory";
import StocksInventoryView from "./StocksInventoryView";
import StocksView from "./StocksView";
import StocksEdit from "./StocksEdit";

const Stocks = () => {
  const {
    token: { colorBgBase },
  } = theme.useToken();

  // Map route paths to required permission keys in roleConfig
  const routes = [
    { path: "inventory", element: <StocksInventory />, permission: "stocks.inventory" },
    { path: "add", element: <StocksCreate />, permission: "stocks.add" },
    { path: "initial", element: <StocksInitial />, permission: "stocks.initial" },
    { path: "in-transit", element: <StocksInTransit />, permission: "stocks.intransit" },
    { path: "delivered", element: <StocksDelivered />, permission: "stocks.delivered" },
    { path: "cancelled", element: <StocksCancelled />, permission: "stocks.cancelled" },
    { path: ":id/view", element: <StocksView />, permission: "stocks.view" },
    { path: "inventory/:id/view", element: <StocksInventoryView />, permission: "stocks.inventory" },
    { path: ":id/edit", element: <StocksEdit />, permission: "stocks.edit" },
  ];

  return (
    <div className="p-6 min-h-full" style={{ backgroundColor: colorBgBase }}>
      <Routes>
        <Route index element={<Navigate to="initial" />} />

        {routes.map((r) => (
          <Route
            key={r.path}
            element={<ProtectedRoute required={r.permission} />}
          >
            <Route path={r.path} element={r.element} />
          </Route>
        ))}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default Stocks;
