import { useEffect, useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import { getAllInventory } from "../../api/stocksHandler";
import { Button, Space, Table } from "antd";
import { EyeOutlined } from "@ant-design/icons";
import StocksInventoryFilterBar from "./StocksInventoryFilterBar";
import { usePermission } from "./../../hooks/usePermission";

const StocksInventory = () => {
  const { check } = usePermission();
  const canView = check("stocks.view");

  // Keeping searchParams and setSearchParams for persistent state (e.g., page size)
  const [searchParams, setSearchParams] = useSearchParams();

  // State for original, unfiltered data fetched from API
  const [originalData, setOriginalData] = useState([]);

  // State for data displayed in the table (filtered/searched subset of originalData)
  const [data, setData] = useState([]);

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // 1. Local State for Filters
  const [searchText, setSearchText] = useState("");
  const [filters, setFilters] = useState({
    category: null, // Removed reliance on searchParams for local filtering
    order: null,
    // quantityOrder: "htl"
  });

  // 2. Pagination state is simplified
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 6,
    total: 0,
  });

  // --- API Fetch (runs once) ---
  const fetchData = async () => {
    setLoading(true);
    try {
      // NOTE: Assuming getAllInventory() returns all data for client-side filtering
      const res = await getAllInventory();

      setOriginalData(res.data);
      setData(res.data); // Initialize displayed data with full set

      setPagination((prev) => ({
        ...prev,
        total: res.data.length, // Total items is the length of all data
      }));
    } catch (err) {
      console.error("Error fetching inventory:", err);
    } finally {
      setLoading(false);
    }
  };

  // --- Filtering Logic (runs on every filter/search change) ---
  const filterAndSortData = () => {
    let filtered = originalData;

    // 1. Search Filtering
    if (searchText) {
      const lowerSearchText = searchText.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.productName?.toLowerCase().includes(lowerSearchText) ||
          item.category?.toLowerCase().includes(lowerSearchText)
      );
    }

    // 2. Category Filtering
    if (filters.category) {
      filtered = filtered.filter((item) => item.category === filters.category);
    }

    // 3. Sorting
    filtered.sort((a, b) => {
      const nameA = a.productName.toUpperCase();
      const nameB = b.productName.toUpperCase();

      if (nameA < nameB) return filters.order === "asc" ? -1 : 1;
      if (nameA > nameB) return filters.order === "asc" ? 1 : -1;
      return 0; // names must be equal
    });

    // 4. Quantity Sorting
    // filtered.sort((a, b) => {
    //     const qtyA = a.quantity;
    //     const qtyB = b.quantity;

    //     if (qtyA < qtyB) return filters.quantityOrder === "htl" ? -1 : 1;
    //     if (qtyA > qtyB) return filters.quantityOrder === "lth" ? 1 : -1;
    //     return 0; // names must be equal
    // });

    // Update the table data and reset pagination to page 1
    setData(filtered);
    setPagination((prev) => ({
      ...prev,
      total: filtered.length,
      current: 1, // Always go to page 1 after filtering/searching
    }));
  };

  // --- Handlers ---

  // Handle Search is now merged with Apply Filters
  const handleApplyFilters = () => {
    // Only need to run the filter function as state is already updated
    filterAndSortData();
  };

  const handleReset = () => {
    // Reset all local states and run filter
    setSearchText("");
    setFilters({ category: "", order: "asc" });

    // Restore original data and reset total/current page
    setData(originalData);
    setPagination((prev) => ({
      ...prev,
      total: originalData.length,
      current: 1,
    }));
    setSearchParams({}); // Clear URL params if desired
  };

  const handleTransition = () => {
    navigate("/stocks/add");
  };

  // --- Effect Hooks ---

  // Fetch all data only once on mount
  useEffect(() => {
    fetchData();
  }, []);

  // Use this effect to automatically filter when searchText or filters change
  // Note: We only call filterAndSortData inside handleApplyFilters to manually trigger it.
  // If you wanted *real-time* searching/filtering, you'd move this call here.
  // useEffect(() => {
  //   filterAndSortData();
  // }, [searchText, filters, originalData]);

  // --- Table Logic ---

  // We use useMemo to slice the filtered data for current page display
  const paginatedData = useMemo(() => {
    const start = (pagination.current - 1) * pagination.pageSize;
    const end = start + pagination.pageSize;
    return data.slice(start, end);
  }, [data, pagination]);

  const handleTableChange = (newPagination) => {
    // Update pagination state, no need to call fetchData
    setPagination((prev) => ({
      ...prev,
      current: newPagination.current,
      pageSize: newPagination.pageSize,
    }));

    // Optional: Keep URL params updated for page and pageSize
    setSearchParams({
      page: newPagination.current,
      pageSize: newPagination.pageSize,
    });
  };

  const columns = [
    {
      title: "Product Name",
      dataIndex: "productName",
      key: "productName",
      render: (text) => <strong>{text}</strong>,
      // Removed sorter property as sorting is handled locally in filterAndSortData
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
    },
    {
      title: "Total Quantity",
      dataIndex: "totalQuantity",
      key: "totalQuantity",
      responsive: ["lg"],
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          {canView && (
            <Button
              icon={<EyeOutlined />}
              size="small"
              onClick={() => navigate(`/stocks/inventory/${record._id}/view`)}
              type="dashed"
            >
              View
            </Button>
          )}
        </Space>
      ),
    },
  ];

  return (
    <>
      <PageHeader title={"Inventory Stocks"} />
      <StocksInventoryFilterBar
        searchText={searchText}
        setSearchText={setSearchText}
        // Use handleApplyFilters for both search and filtering
        handleSearch={handleApplyFilters}
        handleTransition={handleTransition}
        filters={filters}
        setFilters={setFilters}
        handleApplyFilters={handleApplyFilters}
        handleReset={handleReset}
      />

      <Table
        columns={columns}
        // Use the paginated slice of the filtered data
        dataSource={paginatedData}
        rowKey="_id"
        pagination={{
          ...pagination,
          showSizeChanger: true,
          pageSizeOptions: ["6", "10", "15", "20", "50", "100"], // Simplified options
          onShowSizeChange: (current, size) => {
            // Update pagination and set URL params
            setPagination((prev) => ({ ...prev, pageSize: size, current: 1 }));
            setSearchParams({ ...searchParams, page: 1, pageSize: size });
          },
        }}
        loading={loading}
        onChange={handleTableChange} // Only handles pagination
        scroll={{ x: "max-content" }}
        className="whitespace-nowrap"
        size="large"
      />
    </>
  );
};

export default StocksInventory;
