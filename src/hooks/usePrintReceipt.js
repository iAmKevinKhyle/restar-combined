import { useCallback, useState, useEffect } from "react";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { getSettings } from "../api/settingsHandler";
import { getSales } from "../api/salesHandler";

export default function usePrintReceipt(invoiceId, currencySymbol = "PHP ") {
  const [company, setCompany] = useState(null);
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);

  // --- Fetch data ---
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const companyData = await getSettings();
        const invoiceData = await getSales({ id: invoiceId });

        setCompany(companyData.data);
        setInvoice(invoiceData.data);
      } catch (err) {
        console.error("Error fetching receipt data:", err);
      } finally {
        setLoading(false);
        setReady(true)
      }
    };

    if (invoiceId) fetchData();
  }, [invoiceId]);

  // --- Print function ---
  const printReceipt = useCallback(() => {
    if (!company || !invoice) {
      console.warn("Receipt data not ready yet");
      return;
    }

    const doc = new jsPDF();
    const docWidth = doc.internal.pageSize.getWidth();
    const margin = 14;
    const columnRight = docWidth - margin;

    // --- COMPANY INFO ---
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text(
      company?.companyName?.toUpperCase() || "COMPANY NAME",
      docWidth / 2,
      20,
      { align: "center" }
    );

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(company?.tagline || "", docWidth / 2, 27, { align: "center" });
    doc.text(company?.address || "", docWidth / 2, 34, { align: "center" });
    doc.text(`Phone: ${company?.phone || "---"}`, docWidth / 2, 41, {
      align: "center",
    });
    doc.text(`Email: ${company?.email || "---"}`, docWidth / 2, 48, {
      align: "center",
    });

    // --- RECEIPT HEADER TEXT ---
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    const headerLines = (company?.receiptHeaderText || "").split("\n");
    headerLines.forEach((line, index) => {
      doc.text(line, docWidth / 2, 55 + index * 5, { align: "center" }); // smaller spacing
    });

    const headerHeight = 55 + headerLines.length * 5;

    // --- RECEIPT TITLE ---
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("RECEIPT", columnRight, 20, { align: "right" });

    // --- LINE SEPARATOR ---
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, headerHeight + 5, columnRight, headerHeight + 5);

    // --- RECEIPT DETAILS ---
    const createdDate = new Date(invoice.createdAt).toLocaleString();
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    let currentY = headerHeight + 15;
    doc.text(`Invoice No: ${invoice.invoiceNumber}`, margin, currentY);
    currentY += 7;
    doc.text(`Date: ${createdDate}`, margin, currentY);
    currentY += 7;
    doc.text(
      `Payment Method: ${invoice.paymentMethod?.toUpperCase() || "---"}`,
      margin,
      currentY
    );
    currentY += 7;
    doc.text(
      `Cashier: ${invoice.createdBy?.fullName || "---"}`,
      margin,
      currentY
    );

    // --- ITEMS TABLE ---
    const tableColumn = [
      "Product",
      "Qty",
      "Unit Price",
      "Line Total",
      "Status",
    ];
    const tableRows = invoice.items.map((item) => {
      const unit = Number(item.priceAtSale?.$numberDecimal || 0);
      const qty = Number(item.quantitySold || 0);
      return [
        item.productName,
        qty,
        `${currencySymbol} ${unit.toFixed(2)}`,
        `${currencySymbol} ${(qty * unit).toFixed(2)}`,
        item.status || "OK",
      ];
    });

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: currentY + 5,
      styles: { fontSize: 10, cellPadding: 2, overflow: "linebreak" },
      headStyles: { fillColor: [22, 160, 133], textColor: [255, 255, 255] },
      columnStyles: {
        0: { cellWidth: "auto" },
        1: { cellWidth: 15, halign: "left" },
        2: { cellWidth: 25, halign: "left" },
        3: { cellWidth: 35, halign: "left" },
        4: { cellWidth: 25, halign: "left" },
      },
      didParseCell: function (data) {
        if (data.section === "body") {
          const rowStatus = data.row.raw[4];
          if (String(rowStatus).toLowerCase() === "returned") {
            data.cell.styles.fillColor = [255, 77, 77];
            data.cell.styles.textColor = [255, 255, 255];
          }
        }
      },
    });

    // --- TOTALS ---
    let finalY = doc.lastAutoTable.finalY + 8;
    const totalLeft = margin;
    const subtotal = Number(invoice.totalAmount?.$numberDecimal || 0);
    const amountPaid = Number(invoice?.amountPaid?.$numberDecimal || 0);
    const changeDue = Number(invoice?.changeDue?.$numberDecimal || 0);

    doc.setFontSize(11);
    doc.text(
      `Total Amount: ${currencySymbol} ${subtotal.toFixed(2)}`,
      totalLeft,
      finalY
    );
    finalY += 7;
    doc.text(
      `Amount Paid: ${currencySymbol} ${amountPaid.toFixed(2)}`,
      totalLeft,
      finalY
    );
    finalY += 7;
    doc.text(
      `Change: ${currencySymbol} ${changeDue.toFixed(2)}`,
      totalLeft,
      finalY
    );

    // --- FOOTER AT BOTTOM ---
    const pageHeight = doc.internal.pageSize.getHeight();
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, pageHeight - 20, columnRight, pageHeight - 20);

    doc.setFontSize(9);
    doc.text(
      `© ${new Date().getFullYear()} ${
        company?.companyName || ""
      }. All rights reserved. | ${
        company?.receiptFooterText?.replace("\n", " ") || ""
      }`,
      docWidth / 2,
      pageHeight - 14,
      { align: "center" }
    );

    // --- SAVE PDF ---
    doc.save(`${invoice.invoiceNumber}.pdf`);
  }, [company, invoice, currencySymbol]);

  return { printReceipt, loading, ready, company, invoice };
}
