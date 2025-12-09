import { Input, Button, Space, Select, DatePicker } from "antd";
import {
  SearchOutlined,
  FilterOutlined,
  ReloadOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import ExportButton from "../../components/ExportButton";
import dayjs from "dayjs";
import { getAllStocks } from "../../api/stocksHandler";

const { RangePicker } = DatePicker;

const StocksFilterBar = ({
  searchText,
  setSearchText,
  handleSearch,
  handleTransition,
  filters,
  setFilters,
  handleApplyFilters,
  handleReset,
}) => {
  const onExportAll = async () => {
    try {
      const res = await getAllStocks({
        page: 1,
        pageSize: null,
        search: "",
        filters: { status: filters?.status },
      });

      return res.data;
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  const onExportFiltered = async () => {
    try {
      const res = await getAllStocks({
        page: 1,
        size: null,
        search: filters?.search || "",
        filters: {
          status: filters?.status?.toLowerCase(),
          startDate: filters?.startDate || null,
          endDate: filters?.endDate || null,
        },
      });

      return res.data;
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  return (
    <>
      <Space direction="vertical" size="small" className="mb-4 w-full">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 w-full">
          <Input.Search
            placeholder="Search Stocks"
            allowClear
            enterButton={<SearchOutlined title="Search" />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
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
            onExportFiltered={onExportFiltered}
            filters={{ ...filters, search: searchText }}
            title={"Stocks Export Data Table"}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 w-full">
          <RangePicker
            value={[
              filters.startDate ? dayjs(filters.startDate) : null,
              filters.endDate ? dayjs(filters.endDate) : null,
            ]}
            onChange={(val) => {
              setFilters({
                ...filters,
                startDate: val ? val[0]?.format("YYYY-MM-DD") : null,
                endDate: val ? val[1]?.format("YYYY-MM-DD") : null,
              });
            }}
            className="w-full lg:col-span-2"
          />

          <Button
            type="default"
            icon={<FilterOutlined />}
            onClick={handleApplyFilters}
            className="w-full lg:col-span-2"
          >
            Apply Filters
          </Button>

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

export default StocksFilterBar;
