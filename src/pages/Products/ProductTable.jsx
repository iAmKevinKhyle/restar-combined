import { useEffect, useState } from "react";
import { Table, Input, Button, Space, Select, Tag } from "antd";
import {
  SearchOutlined,
  FilterOutlined,
  ReloadOutlined,
  EyeOutlined,
  EditOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { getAllProduct } from "../../api/productHandler";
import { useNavigate, useSearchParams } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import ExportButton from "./../../components/ExportButton";
import ProductSelect from "../../components/ProductSelect";
import dayjs from "dayjs";
import { usePermission } from "./../../hooks/usePermission";

const { Option } = Select;

const ProductTable = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState(searchParams.get("search"));
  const [pagination, setPagination] = useState({
    current: parseInt(searchParams.get("page") || 1),
    pageSize: parseInt(searchParams.get("pageSize") || 6),
    total: data.total || 0,
  });
  const [filters, setFilters] = useState({
    category: searchParams.get("category"),
    status: searchParams.get("status"),
  });
  const { check } = usePermission();
  const canEdit = check("products.edit");
  const canView = check("products.view");

  const fetchData = async (params = {}, clean = false) => {
    setLoading(true);
    try {
      const res = await getAllProduct({
        page: params.current || pagination.current,
        size: params.pageSize || pagination.pageSize,
        search: clean ? "" : searchText,
        filters: clean ? {} : filters,
      });

      setData(res.data);

      setPagination({
        ...pagination,
        current: params.current || pagination.current,
        pageSize: params.pageSize || pagination.pageSize,
        total: res.totalItems,
      });
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  const onExportAll = async () => {
    try {
      const res = await getAllProduct({
        page: 1,
        size: null,
        search: "",
        filters: {},
      });

      return res.data;
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  const onExportFiltered = async () => {
    try {
      const res = await getAllProduct({
        page: 1,
        size: null,
        search: filters.search || "",
        filters: {
          category: filters.category,
          status: filters.status,
        },
      });

      return res.data;
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  const handleSearch = () => {
    setSearchParams({
      ...searchParams,
      pageSize: pagination.pageSize || 6,
      search: searchText,
      category: filters.category || "",
      status: filters.status || "",
    });
    fetchData({ current: 1, pageSize: pagination.pageSize });
  };

  const handleApplyFilters = () => {
    setSearchParams({
      ...searchParams,
      pageSize: pagination.pageSize || 6,
      search: searchText || "",
      category: filters.category || "",
      status: filters.status || "",
    });
    fetchData({ current: 1, pageSize: pagination.pageSize });
  };

  const handleReset = () => {
    setSearchText("");
    setFilters({});
    setData([]);
    setPagination({ ...pagination, total: 0, current: 1 });
    setSearchParams({});
    fetchData({ current: 1, pageSize: pagination.pageSize }, true);
  };

  const handleTransition = () => {
    navigate("/products/add");
  };

  const handleTableChange = (newPagination) => {
    const updatedPagination = {
      ...pagination,
      current: newPagination.current,
      pageSize: newPagination.pageSize,
    };

    setPagination(updatedPagination);
    setSearchParams({
      page: updatedPagination.current,
      pageSize: updatedPagination.pageSize,
      search: searchText || "",
      category: filters.category || "",
      status: filters.status || "",
    });

    fetchData(updatedPagination);
  };

  const columns = [
    {
      title: "Product No.",
      dataIndex: "productNumber",
      key: "productNumber",
    },
    {
      title: "Barcode",
      dataIndex: "barcode",
      key: "barcode",
    },
    {
      title: "Product Name",
      dataIndex: "productName",
      key: "productName",
      className: "overflow-hidden text-ellipsis max-w-sm",
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
    },
    {
      title: "Cost Price",
      dataIndex: "productCost",
      key: "productCost",
      render: (value) => `₱${Number(value?.$numberDecimal ?? 0).toFixed(2)}`,
    },
    {
      title: "Selling Price",
      dataIndex: "productPrice",
      key: "productPrice",
      render: (value) => `₱${Number(value?.$numberDecimal ?? 0).toFixed(2)}`,
    },
    {
      title: "Restock Threshold",
      dataIndex: "restockThreshold",
      key: "restockThreshold",
    },
    {
      title: "Status",
      key: "status",
      render: (_, record) => {
        if (record.status === "active")
          return (
            <Tag color="green" className="capitalize">
              {record.status}
            </Tag>
          );
        return (
          <Tag color="red" className="capitalize">
            {record.status}
          </Tag>
        );
      },
    },
    {
      title: "Created",
      dataIndex: "createdBy",
      key: "createdBy",
      render: (createdBy, record) => {
        return (
          <>
            <span>{createdBy?.fullName || "---"}</span>
            <br />
            <span>{dayjs(record?.createdAt).format("MM/DD/YYYY")}</span>
          </>
        );
      },
    },
    {
      title: "Updated",
      dataIndex: "updatedBy",
      key: "updatedBy",
      render: (updatedBy, record) => {
        return (
          <>
            <span>{updatedBy?.fullName || "---"}</span>
            <br />
            <span>{dayjs(record.updatedAt).format("MM/DD/YYYY")}</span>
          </>
        );
      },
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
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/products/${record._id}/view`);
              }}
            >
              View
            </Button>
          )}
          {canEdit && (
            <Button
              icon={<EditOutlined />}
              size="small"
              type="primary"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/products/${record._id}/edit`);
              }}
            >
              Edit
            </Button>
          )}
        </Space>
      ),
    },
  ];

  useEffect(() => {
    fetchData({ current: pagination.current, pageSize: pagination.pageSize });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <PageHeader title={"Products"} />
      <Space direction="vertical" size="small" className="mb-4 w-full">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 w-full">
          <Input.Search
            placeholder="Search Products"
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
            Add New Product
          </Button>

          <ExportButton
            onExportAll={onExportAll}
            onExportFiltered={onExportFiltered}
            filters={{ ...filters, search: searchText }}
            title={"Product Export Data Table"}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 w-full">
          <ProductSelect
            placeholder="Filter by Category"
            value={filters.category}
            onChange={(val) => setFilters({ ...filters, category: val })}
          />

          <Select
            placeholder="Filter by Status"
            allowClear
            value={filters.status}
            onChange={(val) => setFilters({ ...filters, status: val })}
            className="w-full"
          >
            <Option value="active">Active</Option>
            <Option value="inactive">Inactive</Option>
          </Select>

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

      {/* <Space direction="vertical" size="small" className="mb-4 w-full">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 w-[100%]">
          <ProductSummaryCards />
        </div>
      </Space> */}

      <Table
        columns={columns}
        dataSource={data}
        rowKey="_id"
        pagination={{
          ...pagination,
          showSizeChanger: true,
          pageSizeOptions: [
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7",
            "8",
            "9",
            "10",
            "15",
            "20",
            "50",
            "100",
          ],
          onShowSizeChange: (current, size) => {
            setPagination({
              ...pagination,
              pageSize: size,
              current: 1,
            });

            setSearchParams({
              ...searchParams,
              page: 1,
              pageSize: size,
            });

            fetchData({ current: 1, pageSize: size });
          },
        }}
        loading={loading}
        onChange={handleTableChange}
        scroll={{ x: "max-content" }}
        className="whitespace-nowrap"
        size="large"
        footer={() => `Total Products: ${pagination.total}`}
      />
    </>
  );
};

export default ProductTable;
