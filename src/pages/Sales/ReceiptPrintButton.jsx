import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Button, Popconfirm } from "antd";
import { getSettings } from "../../api/settingsHandler";
import { useFetch } from "./../../hooks/useFetch";
import { getSales } from "../../api/salesHandler";

const ReceiptPrintButton = ({ id, title, color, variant, icon, size }) => {
  const { data: company } = useFetch(getSettings);
  const { data: receipt } = useFetch(getSales, { id });
  const currencySymbol = "PHP ";

  const handlePrint = (invoice, company) => {
    const doc = new jsPDF();
    const docWidth = doc.internal.pageSize.getWidth();
    const margin = 14;
    const columnRight = docWidth - margin;

    // --- COMPANY INFO ---
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text(company.companyName.toUpperCase() || "COMPANY NAME", margin, 20);

    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text(company.tagline || "", margin, 26);
    doc.text(company.address || "", margin, 32);
    doc.text(`Phone: ${company.phone || "---"}`, margin, 38);
    doc.text(`Email: ${company.email || "---"}`, margin, 44);

    // --- RECEIPT TITLE ---
    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("RECEIPT", columnRight, 20, { align: "right" });

    // --- LINE SEPARATOR ---
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, 50, columnRight, 50);

    // --- RECEIPT DETAILS ---
    const createdDate = new Date(invoice.createdAt).toLocaleString();

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Invoice No: ${invoice.invoiceNumber}`, margin, 60);
    doc.text(`Date: ${createdDate}`, margin, 67);
    doc.text(
      `Payment Method: ${invoice.paymentMethod.toUpperCase()}`,
      margin,
      74
    );
    doc.text(`Cashier: ${invoice.createdBy.fullName}`, margin, 81);

    // --- ITEMS TABLE ---
    const tableColumn = [
      "Product",
      "Qty",
      "Unit Price",
      "Line Total",
      "Status",
    ];

    const tableRows = invoice.items.map((item) => {
      const unit = Number(item.priceAtSale.$numberDecimal);
      const qty = Number(item.quantitySold);

      return [
        item.productName,
        qty,
        `${currencySymbol} ${unit.toFixed(2)}`,
        `${currencySymbol} ${(qty * unit).toFixed(2)}`,
        item.status || "OK", // default if no status field
      ];
    });

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 95,
      styles: {
        fontSize: 11,
        cellPadding: 2,
        overflow: "linebreak",
      },
      headStyles: {
        fillColor: [22, 160, 133],
        textColor: [255, 255, 255],
      },
      columnStyles: {
        0: { cellWidth: "auto" }, // Product name expands
        1: { cellWidth: 15, halign: "left" },
        2: { cellWidth: 25, halign: "left" },
        3: { cellWidth: 40, halign: "left" },
        4: { cellWidth: 25, halign: "left" }, // Status column
      },

      // ⭐ Highlight returned items in red
      didParseCell: function (data) {
        if (data.section === "body") {
          const rowStatus = data.row.raw[4]; // status column index

          if (String(rowStatus).toLowerCase() === "returned") {
            data.cell.styles.fillColor = [255, 77, 77]; // red background
            data.cell.styles.textColor = [255, 255, 255]; // white text
          }
        }
      },
    });

    // --- TOTALS SECTION ---
    let finalY = doc.lastAutoTable.finalY + 10;
    const totalLeft = margin;

    const subtotal = Number(invoice.totalAmount.$numberDecimal);
    // const totalCost = Number(invoice.totalCost.$numberDecimal);
    const amountPaid = Number(invoice?.amountPaid?.$numberDecimal) || 0;
    const changeDue = Number(invoice?.changeDue?.$numberDecimal) || 0;

    // --- LEFT COLUMN: INTERNAL DATA (COST/PROFIT) ---
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(
      `Total Amount: ${currencySymbol} ${subtotal.toFixed(2)}`,
      totalLeft,
      finalY
    );
    finalY += 8;
    doc.text(
      `Amount Paid: ${currencySymbol} ${amountPaid.toFixed(2)}`,
      totalLeft,
      finalY
    );
    finalY += 8;
    doc.text(
      `Change: ${currencySymbol} ${changeDue.toFixed(2)}`,
      totalLeft,
      finalY
    );

    // --- FOOTER ---
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, 280, columnRight, 280);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(
      `© ${new Date().getFullYear()} ${
        company.companyName
      }. All rights reserved. | ${company.receiptFooterText.replace(
        "\n",
        " "
      )}`,
      margin,
      287
    );

    doc.save(`${invoice.invoiceNumber}.pdf`);
  };

  return (
    <Popconfirm
      title="Print Receipt"
      description="Print this receipt in pdf?"
      onConfirm={() => handlePrint(receipt.data, company.data)}
      onCancel={() => console.log("Print Action Canceled!")}
      okText="Yes"
      cancelText="Cancel"
      placement="topRight"
    >
      <Button color={color} variant={variant} icon={icon} size={size}>
        {title}
      </Button>
    </Popconfirm>
  );
};

export default ReceiptPrintButton;
