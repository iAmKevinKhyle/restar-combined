// SalesSummaryCard.jsx
import { useState, useEffect } from "react";
import { Card, DatePicker, Row, Col, Statistic, Space } from "antd";
import dayjs from "dayjs";
import {
  getRangeSalesSummary,
  getTodaySalesSummary,
} from "../../api/statsHandler";

const { RangePicker } = DatePicker;

const SalesSummaryCard = () => {
  const [dailyDate, setDailyDate] = useState(dayjs());
  const [rangeDate, setRangeDate] = useState([
    dayjs().subtract(7, "day"),
    dayjs(),
  ]);
  const [dailyData, setDailyData] = useState(null);
  const [rangeData, setRangeData] = useState(null);

  // Fetch daily sales
  const fetchDailySales = async (date) => {
    try {
      const res = await getTodaySalesSummary(date);
      if (res.data.success) setDailyData(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch range sales
  const fetchRangeSales = async (from, to) => {
    try {
      const res = await getRangeSalesSummary({ from, to });
      if (res.data.success) setRangeData(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchDailySales(dailyDate);
    fetchRangeSales(rangeDate[0], rangeDate[1]);
  }, [dailyDate, rangeDate]);

  return (
    <>
      {/* Daily Sales Card */}
      <Card title={<div>Daily Sales</div>}>
        {dailyData ? (
          <>
            <div className="mb-3">
              <DatePicker
                value={dailyDate}
                onChange={(date) => {
                  setDailyDate(date);
                  fetchDailySales(date);
                }}
                className="w-full"
                allowClear={false}
              />
            </div>
            <Row gutter={16}>
              <Col span={8}>
                <Statistic
                  title="Total Sales Amount"
                  value={dailyData.totalSalesAmount}
                  prefix="₱"
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="Total Sales Cost"
                  value={dailyData.totalSalesCost}
                  prefix="₱"
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="Total Transactions"
                  value={dailyData.totalTransactions}
                />
              </Col>
            </Row>
          </>
        ) : (
          <p>Loading...</p>
        )}
      </Card>

      {/* Range Sales Card */}
      <Card title={<div>Sales Summary (Range)</div>}>
        {rangeData ? (
          <>
            <div className="mb-3">
              <RangePicker
                className="w-full"
                value={rangeDate}
                onChange={(dates) => {
                  setRangeDate(dates);
                  fetchRangeSales(dates[0], dates[1]);
                }}
              />
            </div>
            <Row gutter={16}>
              <Col span={8}>
                <Statistic
                  title="Total Sales Amount"
                  value={rangeData.totalSalesAmount}
                  prefix="₱"
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="Total Sales Cost"
                  value={rangeData.totalSalesCost}
                  prefix="₱"
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="Total Transactions"
                  value={rangeData.totalTransactions}
                />
              </Col>
            </Row>
          </>
        ) : (
          <p>Loading...</p>
        )}
      </Card>
    </>
  );
};

export default SalesSummaryCard;
