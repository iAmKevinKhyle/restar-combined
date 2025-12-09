import { useEffect, useState, useMemo, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import { getAllSales } from "../../api/salesHandler";
import ReceiptTable from "./ReceiptTable";
import ReceiptFilterBar from "./ReceiptFilterBar";

const ReceiptList = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // State to hold the complete, unfiltered dataset
  const [originalData, setOriginalData] = useState([]);
  // State to hold the currently filtered and displayed data
  const [filteredData, setFilteredData] = useState([]);

  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState(
    searchParams.get("search") || ""
  );

  // Pagination state is simplified, total is determined locally
  const [pagination, setPagination] = useState({
    current: parseInt(searchParams.get("page") || 1),
    pageSize: parseInt(searchParams.get("pageSize") || 6),
    total: 0,
  });

  // --- 1. Fetch ALL Data (Once on Mount) ---
  const fetchData = async () => {
    setLoading(true);
    try {
      // NOTE: We now assume getAllSales fetches ALL records for local processing
      const res = await getAllSales({
        page: 1,
        size: null, // Requesting all data
      });

      setOriginalData(res.data); // Store all data
      setFilteredData(res.data); // Start with all data displayed

      setPagination((prev) => ({
        ...prev,
        total: res.data.length, // Total is the full count
        current: 1, // Reset to page 1
      }));
    } catch (err) {
      console.error("Error fetching Receipts:", err);
    } finally {
      setLoading(false);
    }
  };

  // --- 2. Local Filtering Logic ---
  const applyLocalFilters = useCallback(() => {
    let result = originalData;

    // Apply Search Filter
    if (searchText) {
      const lowerSearchText = searchText.toLowerCase();
      result = result.filter(
        (item) =>
          // Example fields to search (adjust these to match your data structure)
          item.invoiceNumber?.toLowerCase().includes(lowerSearchText) ||
          item.createdBy?.fullName?.toLowerCase().includes(lowerSearchText) ||
          item.updatedBy?.fullName?.toLowerCase().includes(lowerSearchText) ||
          item.status?.toLowerCase().includes(lowerSearchText)
      );
    }

    // Update the filtered data for display
    setFilteredData(result);

    // Reset pagination based on the filtered data count
    setPagination((prev) => ({
      ...prev,
      total: result.length,
      current: 1, // Always return to page 1 after filtering
    }));

    // Update URL search parameter
    setSearchParams({ search: searchText || "" });
  }, [originalData, searchText, setSearchParams]);

  // --- 3. Memoize Paginated Data ---
  // Slices the filtered data array to show only the current page's content
  const paginatedData = useMemo(() => {
    const start = (pagination.current - 1) * pagination.pageSize;
    const end = start + pagination.pageSize;
    return filteredData.slice(start, end);
  }, [filteredData, pagination]);

  // --- 4. Handlers ---

  // handleSearch now triggers the local filter logic
  const handleSearch = () => {
    applyLocalFilters();
  };

  const handleTransition = () => {
    navigate("/receipt/create");
  };

  // handleTableChange only manages pagination state locally
  const handleTableChange = (newPagination) => {
    const updatedPagination = {
      ...pagination,
      current: newPagination.current,
      pageSize: newPagination.pageSize,
    };

    setPagination(updatedPagination);

    // Update URL params for persistence, but NO new API call
    setSearchParams({
      page: updatedPagination.current,
      pageSize: updatedPagination.pageSize,
      search: searchText || "",
    });
  };

  const handleReset = () => {
    // 1. Clear the input state
    setSearchText("");

    // 2. Clear URL parameter
    setSearchParams({  });

    // 3. Re-run the local filter logic with the empty search string
    // You may need to call a function like applyLocalFilters() if it's designed
    // to run immediately using the updated state.
    applyLocalFilters();
  };

  // --- 5. Effects ---

  // Fetch all data only on component mount
  useEffect(() => {
    fetchData();
  }, []);

  // Optionally, re-apply filters if original data changes (though it shouldn't often)
  // useEffect(() => {
  //   applyLocalFilters();
  // }, [applyLocalFilters]);

  return (
    <>
      <PageHeader title={"Receipt List"} />
      <ReceiptFilterBar
        searchText={searchText}
        setSearchText={setSearchText}
        handleSearch={handleSearch}
        handleTransition={handleTransition}
        handleReset={handleReset}
      />

      <ReceiptTable
        // Use the paginated slice of the filtered data
        data={paginatedData}
        pagination={pagination}
        // setPagination is not needed here, only in handleTableChange
        // setPagination={setPagination}
        loading={loading}
        handleTableChange={handleTableChange}
        // searchParams, setSearchParams, fetchData are no longer strictly needed in the table component
      />
    </>
  );
};

export default ReceiptList;
