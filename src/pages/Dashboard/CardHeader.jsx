// CardHeader.jsx
import React, { useState } from "react";
import { Button, Popconfirm } from "antd";
import GenerateSalesReportModal from "./GenerateSalesReportModal";

const CardHeader = ({
  title,
  buttonText,
  onButtonClick,
  className = "flex justify-between items-center mb-2",
}) => {
  const [openReport, setOpenReport] = useState(false);

  return (
    <div className={className}>
      <h2>{title}</h2>
      {buttonText && onButtonClick && (
        <Button size="small" onClick={() => setOpenReport(true)}>
          {buttonText}
        </Button>
      )}

      <GenerateSalesReportModal
        open={openReport}
        onClose={() => setOpenReport(false)}
      />
    </div>
  );
};

export default CardHeader;
