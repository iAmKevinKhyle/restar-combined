import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportToPDF = (
  data,
  filters = { Users: "All" },
  title = "Export Report",
  headerInfo = {
    company: "Your Company Name",
    tagline: "Reliable • Fast • Secure",
    contact: "Email: info@company.com | Phone: (000) 123-4567",
  }
) => {
  // Landscape (L), millimeters (mm), A4 size
  const doc = new jsPDF("landscape", "mm", "a4");

  // --- HEADER SECTION ---
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text(headerInfo.company, 14, 15);

  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text(headerInfo.tagline, 14, 22);

  doc.setFontSize(10);
  doc.text(headerInfo.contact, 14, 28);

  // Title (right side)
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text(title, 250, 15, { align: "right" });

  // Separator line
  doc.setLineWidth(0.5);
  doc.line(14, 32, 280, 32);

  let metaY = 40;

  // --- FILTER SECTION ---
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("Applied Filters:", 14, metaY);
  metaY += 6;

  doc.setFont("helvetica", "normal");
  Object.entries(filters || {}).forEach(([key, value]) => {
    doc.text(`${key}: ${value || "—"}`, 20, metaY);
    metaY += 5;
  });
  metaY += 10;

  // --- TABLE CREATION ---
  const excludedFields = ["password", "__v", "description"];

  const columns = Object.keys(data[0] || {}).filter(
    (key) => !excludedFields.includes(key)
  );

  const rows = data.map((item) => columns.map((col) => item[col]));

  autoTable(doc, {
    startY: metaY,
    head: [columns],
    body: rows,
    theme: "grid",

    styles: {
      fontSize: 8, // smaller font for cleaner table
      cellPadding: 2,
    },

    headStyles: {
      fillColor: [41, 128, 185], // blue header
      textColor: 255,
      fontSize: 9,
    },

    alternateRowStyles: {
      fillColor: [245, 245, 245],
    },

    margin: { left: 14, right: 14 },
    tableWidth: "auto",
  });

  doc.save(`${title}.pdf`);
};
