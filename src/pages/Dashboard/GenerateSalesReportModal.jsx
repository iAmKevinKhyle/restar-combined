import { useState } from "react";
import {
  Modal,
  Button,
  DatePicker,
  Form,
  App,
  Divider,
  Typography,
  Spin,
} from "antd";
import { FilePdfOutlined, BarChartOutlined } from "@ant-design/icons";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
// import dayjs from "dayjs";
import { getSettings } from "./../../api/settingsHandler";
import {
  getLeastSoldProducts,
  getMostSoldProducts,
  getRangeSalesSummary,
  getTodaySalesSummary,
  getTopCashierByTransaction,
} from "../../api/statsHandler";
import { getAllInventory } from "./../../api/stocksHandler";

const { RangePicker } = DatePicker;
const { Title, Text } = Typography;

export default function GenerateSalesReportModal({ open, onClose }) {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const { message } = App.useApp();

  const handleGenerate = async () => {
    try {
      const end = new Date(); // today
      const start = new Date(); // copy today
      start.setDate(end.getDate() - 7); // subtract 7 days

      setLoading(true);

      // Fetch all API data needed for the report
      const [
        settingsRes,
        todaySummaryRes,
        weekSummaryRes,
        inventoryRes,
        mostSoldRes,
        leastSoldRes,
        cashiersRes,
      ] = await Promise.all([
        getSettings(),
        getTodaySalesSummary(),
        getRangeSalesSummary({ from: start, to: end }),
        getAllInventory(),
        getMostSoldProducts(10),
        getLeastSoldProducts(10),
        getTopCashierByTransaction({ limit: 10 }),
      ]);

      const formatDate = (date) => date.toISOString().split("T")[0];

      generatePDF({
        settings: settingsRes.data,

        today: todaySummaryRes.data.data,
        range: weekSummaryRes.data.data,

        inventory: inventoryRes.data,

        mostSold: mostSoldRes.data,
        leastSold: leastSoldRes.data,
        cashiers: cashiersRes.data,

        startDate: formatDate(start),
        endDate: formatDate(end),
      });

      message.success("Sales report generated!");
      onClose();

      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      message.error("Please complete the required fields.");
    } finally {
      setLoading(false);
    }
  };

  const generatePDF = (report) => {
    const doc = new jsPDF("landscape", "px", "a4");

    const start = new Date(report.startDate);
    const end = new Date(report.endDate);
    const isLast7Days = (end - start) / (1000 * 60 * 60 * 24) === 7; // check if 7-day range
    const dateLabel = isLast7Days
      ? "Last 7 Days"
      : `${start.toLocaleDateString()} → ${end.toLocaleDateString()}`;

    // -------------------------
    // HEADER
    // -------------------------
    doc.setFontSize(20);
    doc.text(report.settings.companyName, 40, 40);

    doc.setFontSize(12);
    doc.text(report.settings.tagline, 40, 58);
    doc.text(report.settings.address, 40, 72);
    doc.text(`Phone: ${report.settings.phone}`, 40, 86);
    doc.text(`Email: ${report.settings.email}`, 40, 100);

    doc.setFontSize(16);
    doc.text(`Sales Report (${report.startDate} → ${report.endDate})`, 40, 125);

    // Spacing
    let y = 150;

    // -------------------------
    // SUMMARY TODAY
    // -------------------------
    doc.setFontSize(14);
    doc.text(`A. Sales Summary — Today`, 40, y - 10);

    autoTable(doc, {
      startY: y,
      theme: "grid",
      head: [["Metric", "Value"]],
      body: [
        ["Total Sales Today", `PHP ${report.today.totalSalesAmount}`],
        ["Total Cost Today", `PHP ${report.today.totalSalesCost}`],
        ["Total Transactions", report.today.totalTransactions],
      ],
    });

    y = doc.lastAutoTable.finalY + 30;

    // -------------------------
    // SUMMARY RANGE (Start → End)
    // -------------------------
    doc.setFontSize(14);
    doc.text(`B. Sales Summary — (${dateLabel})`, 40, y - 10);

    autoTable(doc, {
      startY: y,
      theme: "grid",
      head: [["Metric", "Value"]],
      body: [
        ["Total Sales (Range)", `PHP ${report.range.totalSalesAmount}`],
        ["Total Cost (Range)", `PHP ${report.range.totalSalesCost}`],
        ["Total Transactions", report.range.totalTransactions],
      ],
    });

    y = doc.lastAutoTable.finalY + 30;

    // -------------------------
    // TOP 10 BEST SELLERS
    // -------------------------
    doc.setFontSize(14);
    doc.text("C. Top 10 Best Sellers (7 Days)", 40, y - 10);

    autoTable(doc, {
      startY: y,
      theme: "striped",
      head: [["Product", "Sold", "Subtotal"]],
      body: report.mostSold.map((i) => [
        i.productName,
        i.soldCount,
        `PHP ${Number(i.subtotal.$numberDecimal).toFixed(2)}`,
      ]),
    });

    y = doc.lastAutoTable.finalY + 30;

    // -------------------------
    // TOP 10 LEAST SOLD
    // -------------------------
    doc.setFontSize(14);
    doc.text("D. Top 10 Least Sold (7 Days)", 40, y - 10);

    autoTable(doc, {
      startY: y,
      theme: "striped",
      head: [["Product", "Sold", "Subtotal"]],
      body: report.leastSold.map((i) => [
        i.productName,
        i.soldCount,
        `PHP ${Number(i.subtotal.$numberDecimal).toFixed(2)}`,
      ]),
    });

    y = doc.lastAutoTable.finalY + 30;

    // -------------------------
    // CASHIER PERFORMANCE
    // -------------------------
    doc.setFontSize(14);
    doc.text("E. Cashier Performance", 40, y - 10);

    autoTable(doc, {
      startY: y,
      theme: "grid",
      head: [["Cashier", "Transactions", "Total Earned"]],
      body: report.cashiers.map((c) => [
        c.cashierName,
        c.transactionCount,
        `PHP ${Number(c.totalEarned.$numberDecimal).toFixed(2)}`,
      ]),
    });

    // -------------------------
    // SAVE
    // -------------------------
    doc.save(`Sales_Report_${report.startDate}_to_${report.endDate}.pdf`);
  };

  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <BarChartOutlined />
          <span>Generate Sales Report?</span>
        </div>
      }
      open={open}
      onCancel={onClose}
      footer={null}
      width={500}
      centered
      destroyOnHidden
    >
      <Form layout="vertical" form={form}>
        <Divider />

        <Button
          type="primary"
          icon={<FilePdfOutlined />}
          size="large"
          block
          loading={loading}
          onClick={handleGenerate}
        >
          Generate PDF Report
        </Button>
      </Form>

      {loading && (
        <div className="flex justify-center mt-4">
          <Spin />
        </div>
      )}
    </Modal>
  );
}
