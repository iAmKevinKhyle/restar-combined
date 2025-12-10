import { theme, Spin, Empty, Button } from "antd";
import { useFetch } from "../../hooks/useFetch";

import SummaryCards from "./SummaryCards";
import DashboardTopAlerts from "./DashboardTopAlerts";
import PageHeader from "../../components/PageHeader";

import { getDashboardStats } from "../../api/statsHandler";
import StockStatusChart from "./StockStatusChart";
import DashboardExpiryAlerts from "./DashboardExpiryAlerts";
import SalesSummaryCard from "./SalesSummaryCard";
import CardHeader from "./CardHeader";
import MostSoldSummaryCard from "./MostSoldSummaryCard";
import LeastSoldSummaryCard from "./LeastSoldSummaryCard";
import TopCashiersSummaryCard from "./TopCashiersSummaryCard";
import { useAuth } from "../../context/AuthContext";

const Dashboard = () => {
  const {
    token: { colorBgBase },
  } = theme.useToken();
  const { user } = useAuth();

  const { data, loading, error } = useFetch(getDashboardStats);

  if (loading)
    return (
      <div className="flex justify-center items-center h-[300px]">
        <Spin size="large" />
      </div>
    );

  if (error)
    return (
      <div className="mt-[300px]">
        <Empty description={error.message} />
      </div>
    );

  const stats = data?.data;
  console.log(stats);
  

  return (
    <div className="p-6" style={{ backgroundColor: colorBgBase }}>
      <PageHeader title={"Dashboard"} />

      {["admin", "manager"].includes(user.role) && (
        <>
          {/* Summary Cards */}
          <CardHeader title={"Inventory Summary"} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <SummaryCards
              productCount={stats.productCount.count}
              delivered={
                stats.stockStatus.find((s) => s._id === "delivered")?.count
              }
              cancelled={
                stats.stockStatus.find((s) => s._id === "cancelled")?.count
              }
              initial={
                stats.stockStatus.find((s) => s._id === "initial")?.count
              }
              lowStockCount={stats?.stockAlert?.lowStockCount[0]?.count || 0}
              outOfStockCount={stats?.stockAlert?.outOfStockCount[0]?.count || 0}
              expiredProducts={stats.expiredProducts.length}
            />
          </div>

          <CardHeader title={"Inventory Alerts"} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <DashboardExpiryAlerts
              expiringProducts={stats.expiringProducts}
              expiredProducts={stats.expiredProducts}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {/* stocks charts */}
            <StockStatusChart data={stats} />

            {/* Alerts Boxes */}
            <DashboardTopAlerts stockAlert={stats.stockAlert} />
          </div>
        </>
      )}

      {["admin", "cashier"].includes(user.role) && (
        <>
          {/* Sales Summary Cards */}
          <CardHeader
            title={"Sales Summary"}
            buttonText={"Generate Sales Report"}
            onButtonClick={() => console.log("Generating Report...")}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <SalesSummaryCard />
          </div>

          <CardHeader title={"Most & Least Sold Products (Last 7 days)"} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <MostSoldSummaryCard />
            <LeastSoldSummaryCard />
          </div>
          <CardHeader title={"Top 5 Cashier (Last 7 days)"} />
          <div className="grid grid-cols-1 gap-4 mb-8">
            <TopCashiersSummaryCard />
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
