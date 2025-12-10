// CardHeader.jsx
import React, { useState } from "react";
import { Button, Popconfirm } from "antd";
import GenerateSalesReportModal from "./GenerateSalesReportModal";
import { usePermission } from "../../hooks/usePermission";

const CardHeader = ({
  title,
  buttonText,
  onButtonClick,
  className = "flex justify-between items-center mb-2",
}) => {
  const [openReport, setOpenReport] = useState(false);
  const { check } = usePermission();
  const canGenerateReport = check('sales.generate_report');

  return (
    <div className={className}>
      <h2>{title}</h2>
      {canGenerateReport &&
        buttonText &&
        onButtonClick && (
          <>
            <Button size="small" onClick={() => setOpenReport(true)}>
              {buttonText}
            </Button>

            <GenerateSalesReportModal
              open={openReport}
              onClose={() => setOpenReport(false)}
            />
          </>
        )}
    </div>
  );
};

export default CardHeader;
