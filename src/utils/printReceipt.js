import escpos from "escpos";
import escposUSB from "escpos-usb"; // USB support
escpos.USB = escposUSB;

// main print function
async function printReceipt(invoice, settings) {
  try {
    const device = new escpos.USB(); // auto-detect USB printer
    const printer = new escpos.Printer(device, { width: 58 }); // 58mm paper

    device.open(async (err) => {
      if (err) {
        console.error("USB Printer Error:", err);
        return;
      }

      printer
        .encode("GB18030")
        .align("CT")
        .style("B")
        .size(1, 1)
        .text(settings.companyName)
        .style("NORMAL")
        .size(0, 0)
        .text(settings.tagline)
        .text(settings.address)
        .text(`Tel: ${settings.phone}`)
        .text(settings.email)
        .newline();

      // Optional header text
      if (settings.receiptHeaderText) {
        settings.receiptHeaderText.split("\n").forEach((t) => {
          printer.text(t);
        });
        printer.newline();
      }

      printer.drawLine();

      // Receipt details
      printer
        .align("LT")
        .text(`Invoice: ${invoice.invoiceNumber}`)
        .text(`Date: ${new Date(invoice.createdAt).toLocaleString()}`)
        .text(`Payment: ${invoice.paymentMethod}`)
        .text(`Status: ${invoice.status}`)
        .newline()
        .drawLine();

      // Items
      printer.align("CT").style("B").text("ITEMS").style("NORMAL").newline();

      let total = 0;

      // ---- ITEMS LOOP ----
      invoice.items.forEach((item) => {
        const name = item.productName;
        const qty = item.quantitySold;
        const price = Number(item.priceAtSale.$numberDecimal);
        const lineTotal = qty * price;

        total += lineTotal;

        // Item Name
        printer.align("LT").text(name);

        // Qty × Price
        printer.align("LT").text(`${qty} × ₱${price.toFixed(2)}`);

        // Item Line Total (Right aligned)
        printer.align("RT").text(`₱${lineTotal.toFixed(2)}`);

        printer.newline();
      });

      // ---- SUMMARY ----
      printer.drawLine();

      // TOTAL
      printer.align("LT").text("TOTAL:");
      printer.align("RT").text(`₱${total.toFixed(2)}`);

      // AMOUNT PAID
      const amountPaid = Number(invoice.amountPaid.$numberDecimal);
      printer.align("LT").text("Amount Paid:");
      printer.align("RT").text(`₱${amountPaid.toFixed(2)}`);

      // CHANGE
      const change = Number(invoice.changeDue.$numberDecimal);
      printer.align("LT").text("Change:");
      printer.align("RT").text(`₱${change.toFixed(2)}`);

      printer.drawLine();
      printer.newline();

      // Footer text
      printer.align("CT");
      if (settings.receiptFooterText) {
        settings.receiptFooterText.split("\n").forEach((t) => printer.text(t));
      }

      printer.newline();
      printer.text("--- End of Receipt ---");

      // Finalize
      printer.cut();
      printer.close();
    });
  } catch (err) {
    console.error("Print Error:", err);
  }
}

export { printReceipt };
