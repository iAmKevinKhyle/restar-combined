import { Button, Dropdown } from "antd";
import { DownOutlined, FileExcelOutlined } from "@ant-design/icons";
import { exportToExcel } from "../utils/exportToExcel";
import { getSettings } from "../api/settingsHandler";
import { useEffect, useState } from "react";

const ExportButton = ({
  onExportAll,
  onExportFiltered,
  filters = {},
  title,
  className,
}) => {
  const [headerInfo, setHeaderInfo] = useState({});

  const onExportCurrentExcel = async () => {
    if (!onExportFiltered) return;
    const FilteredData = await onExportFiltered();
    exportToExcel(FilteredData, filters, title, headerInfo);
  };

  const onExportAllExcel = async () => {
    if (!onExportAll) return;
    const fullData = await onExportAll();
    exportToExcel(fullData, { data: "All" }, title, headerInfo);
  };

  // Build menu dynamically
  const items = [];

  useEffect(() => {
    const getHeaderInfoHandler = async () => {
      try {
        const res = await getSettings();

        if (!res.success) {
          throw new Error("There is as Error in Getting HeaderInfo!");
        }

        setHeaderInfo({
          company: res?.data?.companyName,
          tagline: res?.data?.tagline,
          contact: res?.data?.phone
        });
      } catch (error) {
        console.error(error);
      }
    };
    getHeaderInfoHandler();
  }, []);

  // Show CURRENT TABLE group only if handler exists
  if (onExportFiltered) {
    items.push({
      key: "title-current",
      type: "group",
      label: "Current Table (With filters)",
      children: [
        {
          key: "current-excel",
          label: "Export Current Table (Excel)",
          icon: <FileExcelOutlined style={{ color: "green" }} />,
          onClick: onExportCurrentExcel,
        },
      ],
    });
  }

  // Show ALL DATA group only if handler exists
  if (onExportAll) {
    items.push({
      key: "title-all",
      type: "group",
      label: "All (No filters)",
      children: [
        {
          key: "all-excel",
          label: "Export ALL Data (Excel)",
          icon: <FileExcelOutlined style={{ color: "green" }} />,
          onClick: onExportAllExcel,
        },
      ],
    });
  }

  return (
    <Dropdown menu={{ items }} placement="bottomLeft" className={className}>
      <Button type="primary">
        Export <DownOutlined />
      </Button>
    </Dropdown>
  );
};

export default ExportButton;
