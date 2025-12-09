import * as XLSX from "xlsx";

export const exportToExcel = (
  data,
  filters,
  fileName = "Export Report",
  headerInfo = {
    company: "Your Company Name",
    tagline: "Reliable • Fast • Secure",
    contact: "Email: info@company.com | Phone: (000) 123-4567",
  }
) => {
  const workbook = XLSX.utils.book_new();

  // --- SHEET 1: MAIN DATA ---
  const excludedFields = [
    "password",
    "__v",
    "_id",
    "message",
    "productPriceHistory",
    "productCostHistory",
  ];

  const objectFields = [
    {
      // 1. Created By
      key: "createdBy",
      outputKey: "Created By",
      properties: ["fullName"],
    },
    {
      // 2. Updated By
      key: "updatedBy",
      outputKey: "Updated By",
      properties: ["fullName"],
    },
    // Inside your objectFields array:

    {
      // 3. Selling Price (Deeply Nested or Direct)
      key: "productPrice",
      outputKey: "Selling Price",
      formatter: (priceObject) => {
        let price;

        // Case 1: Deeply Nested (e.g., from your raw data)
        // Checks: priceObject.productPrice.$numberDecimal
        if (priceObject?.productPrice?.$numberDecimal) {
          price = priceObject.productPrice.$numberDecimal;
        }
        // Case 2: Direct $numberDecimal (e.g., { "$numberDecimal": "30" })
        else if (priceObject?.$numberDecimal) {
          price = priceObject.$numberDecimal;
        }

        // Return a formatted string if any price was found
        return price ? `₱ ${price}` : "₱ 0";
      },
    },
    {
      // 4. Cost Price (Deeply Nested or Direct)
      key: "productCost",
      outputKey: "Cost Price",
      formatter: (costObject) => {
        let cost;

        // Case 1: Deeply Nested (e.g., from your raw data)
        // Checks: costObject.productCost.$numberDecimal
        if (costObject?.productCost?.$numberDecimal) {
          cost = costObject.productCost.$numberDecimal;
        }
        // Case 2: Direct $numberDecimal (e.g., { "$numberDecimal": "28" })
        else if (costObject?.$numberDecimal) {
          cost = costObject.$numberDecimal;
        }

        // Return a formatted string if any cost was found
        return cost ? `₱ ${cost}` : "₱ 0";
      },
    },
    {
      key: "overAllCost",
      outputKey: "Overall Cost",
      formatter: (costObject) => {
        let cost;

        if (costObject?.overAllCost?.$numberDecimal) {
          cost = costObject.overAllCost.$numberDecimal;
        }
        else if (costObject?.$numberDecimal) {
          cost = costObject.$numberDecimal;
        }

        return cost ? `₱ ${cost}` : "₱ 0";
      },
    },
    {
      key: "totalCost",
      outputKey: "Total Cost",
      formatter: (costObject) => {
        let cost;

        if (costObject?.totalCost?.$numberDecimal) {
          cost = costObject.totalCost.$numberDecimal;
        }
        else if (costObject?.$numberDecimal) {
          cost = costObject.$numberDecimal;
        }

        return cost ? `₱ ${cost}` : "₱ 0";
      },
    },
    {
      key: "totalAmount",
      outputKey: "Total Sold Amount",
      formatter: (costObject) => {
        let cost;

        if (costObject?.totalAmount?.$numberDecimal) {
          cost = costObject.totalAmount.$numberDecimal;
        }
        else if (costObject?.$numberDecimal) {
          cost = costObject.$numberDecimal;
        }

        return cost ? `₱ ${cost}` : "₱ 0";
      },
    },
    {
      key: "amountPaid",
      outputKey: "Amount Paid",
      formatter: (costObject) => {
        let cost;

        if (costObject?.amountPaid?.$numberDecimal) {
          cost = costObject.amountPaid.$numberDecimal;
        }
        else if (costObject?.$numberDecimal) {
          cost = costObject.$numberDecimal;
        }

        return cost ? `₱ ${cost}` : "₱ 0";
      },
    },
    {
      key: "changeDue",
      outputKey: "Changed",
      formatter: (costObject) => {
        let cost;

        if (costObject?.changeDue?.$numberDecimal) {
          cost = costObject.changeDue.$numberDecimal;
        }
        else if (costObject?.$numberDecimal) {
          cost = costObject.$numberDecimal;
        }

        return cost ? `₱ ${cost}` : "₱ 0";
      },
    },
  ];

  const sanitizedData = data.map((row) => {
    const clone = { ...row };

    // 1. PROCESS AND FLATTEN OBJECT FIELDS
    objectFields.forEach(({ key, outputKey, properties, formatter }) => {
      const objectValue = clone[key];

      // Check if the value exists and is a non-null object
      if (
        objectValue &&
        typeof objectValue === "object" &&
        !Array.isArray(objectValue)
      ) {
        let finalValue = "";

        if (formatter) {
          // Use the custom formatter for complex fields (Price, Cost)
          finalValue = formatter(objectValue);
        } else {
          // Extract and join values for simple objects (CreatedBy, UpdatedBy)
          const extractedValues = properties
            .map((prop) => objectValue[prop])
            .filter((val) => val !== undefined && val !== null);

          finalValue = extractedValues.join(" - ");
        }

        // Assign the new value to the specified output key, then delete the original object key
        clone[outputKey || key] = finalValue;
      }

      // Delete the original object key after processing to avoid including the raw object
      delete clone[key];
    });

    // 2. REMOVE OTHER EXCLUDED FIELDS
    excludedFields.forEach((field) => delete clone[field]);

    return clone;
  });

  const dataSheet = XLSX.utils.json_to_sheet(sanitizedData);

  // --- AUTO-FIT COLUMN WIDTHS ---
  const autoFitColumns = (sheet, jsonData) => {
    const keys = Object.keys(jsonData[0] || {});
    sheet["!cols"] = keys.map((key) => {
      const maxLength = Math.max(
        key.length,
        ...jsonData.map((row) => (row[key] ? row[key].toString().length : 0))
      );
      return { wch: maxLength + 2 }; // +2 for padding
    });
  };

  autoFitColumns(dataSheet, sanitizedData);

  XLSX.utils.book_append_sheet(workbook, dataSheet, "Data");

  // --- SHEET 2: METADATA ---
  const metadata = [
    [headerInfo.company],
    [headerInfo.tagline],
    [headerInfo.contact],
    [],
    ["Export Title:", fileName],
    [],
    ["Filters"],
    ...Object.entries(filters || {}).map(([key, value]) => [key, value || "—"]),
  ];

  const metaSheet = XLSX.utils.aoa_to_sheet(metadata);

  // Auto-fit Metadata Columns
  const metaMaxCols = metadata.reduce(
    (max, row) => Math.max(max, row.length),
    0
  );

  metaSheet["!cols"] = Array.from({ length: metaMaxCols }).map(
    (_, colIndex) => {
      const maxLength = Math.max(
        ...metadata.map((row) =>
          row[colIndex] ? row[colIndex].toString().length : 0
        )
      );
      return { wch: maxLength + 2 };
    }
  );

  const timestamp = new Date()
    .toISOString()
    .replace(/T/, "_")
    .replace(/:/g, "-")
    .replace(/\..+/, "");

  const finalFileName = `${fileName}_${timestamp}.xlsx`;

  XLSX.utils.book_append_sheet(workbook, metaSheet, "Metadata");

  XLSX.writeFile(workbook, finalFileName);
};
