import { Input, Button, Space } from "antd"; // Removed Select, DatePicker
import {
  SearchOutlined,
  PlusOutlined,
  ReloadOutlined, // Added for the Clear Search button
} from "@ant-design/icons";
import ExportButton from "../../components/ExportButton";
import { getAllSales } from "../../api/salesHandler";

const ReceiptFilterBar = ({
  searchText,
  setSearchText,
  handleSearch, // Used for the search button (Input.Search)
  handleTransition,
  handleReset, // <-- NEW PROP for clearing search and resetting state
}) => {
  const onExportAll = async () => {
    try {
      const res = await getAllSales({
        page: 1,
        size: null,
        search: "",
      });

      // Assuming res.data is the array of all sales records
      return res.data; 
    } catch (err) {
      console.error("Error fetching sales data:", err);
    }
  };

  // Removed the commented-out onExportFiltered function

  return (
    <>
      <Space direction="vertical" size="small" className="mb-4 w-full">
        <div className="grid grid-cols-10 md:grid-cols-10 gap-2 w-full">
          {/* Search Input, now spans 1 column on desktop to make room for the new button */}
          <Input.Search
            placeholder="Search Receipt"
            allowClear
            enterButton={<SearchOutlined title="Search" />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onSearch={handleSearch}
            className="w-full col-span-10 md:col-span-6"
          />

          {/* ADDED CLEAR SEARCH BUTTON */}
          <Button
            type="dashed"
            icon={<ReloadOutlined />}
            onClick={handleReset} // Calls the new handler from parent
            className="w-full col-span-5 md:col-span-2"
          >
            Clear Search
          </Button>

          {/* <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleTransition}
            className="w-full col-span-5 md:col-span-2"
          >
            Create Receipt
          </Button> */}

          <ExportButton
            onExportAll={onExportAll}
            onExportFiltered={null}
            title={"Receipt Export Data Table"} // Adjusted title for clarity
            className="w-full col-span-5 md:col-span-2"
          />
        </div>

        {/* Removed the second, empty/commented-out div for filters */}
        
      </Space>
    </>
  );
};

export default ReceiptFilterBar;