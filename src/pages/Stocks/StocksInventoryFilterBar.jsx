import { Input, Button, Space, Select } from "antd";
import {
  SearchOutlined,
  FilterOutlined,
  ReloadOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import ExportButton from "../../components/ExportButton";
import ProductSelect from "../../components/ProductSelect";
import { getAllInventory } from "../../api/stocksHandler";

// Removed: const { RangePicker } = DatePicker;
const { Option } = Select;

const StocksInventoryFilterBar = ({
  searchText,
  setSearchText,
  handleSearch, // Used for 'Apply Filters'
  handleTransition,
  filters,
  setFilters,
  handleApplyFilters,
  handleReset,
}) => {
  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const onExportAll = async () => {
    try {
      const res = await getAllInventory();

      return res.data;
    } catch (err) {
      console.error("Error fetching product stocks:", err);
    }
  };

  return (
    <>
      <Space direction="vertical" size="small" className="mb-4 w-full">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 w-full">
          <Input.Search
            placeholder="Search Inventory Stocks"
            allowClear
            enterButton={<SearchOutlined title="Search" />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            // 👇 Changed to run filtering logic
            onSearch={handleSearch}
            className="w-full col-span-2"
          />

          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleTransition}
            className="w-full"
          >
            Add New Stocks
          </Button>

          <ExportButton
            onExportAll={onExportAll}
            onExportFiltered={null}
            title={"Product Stocks Data Table"}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2 w-full">
          {/* Category Select */}
          <ProductSelect
            className="w-full lg:col-span-2"
            value={filters.category}
            // Update local state when category changes
            onChange={(value) => handleFilterChange("category", value)}
          />

          {/* Order Select */}
          <Select
            placeholder="Select order"
            value={filters.order}
            className="w-full lg:col-span-2"
            // Update local state when order changes
            onChange={(value) => handleFilterChange("order", value)}
          >
            <Option value="asc">Ascending (A-Z)</Option>
            <Option value="desc">Descending (Z-A)</Option>
          </Select>

          {/* Apply Filters (Now triggers filterAndSortData in parent) */}
          <Button
            type="default"
            icon={<FilterOutlined />}
            onClick={handleApplyFilters}
            className="w-full lg:col-span-1"
          >
            Apply Filters
          </Button>

          {/* Reset (Now triggers handleReset in parent) */}
          <Button
            type="dashed"
            icon={<ReloadOutlined />}
            onClick={handleReset}
            className="w-full"
          >
            Reset
          </Button>
        </div>
      </Space>
    </>
  );
};

export default StocksInventoryFilterBar;
