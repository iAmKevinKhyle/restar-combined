import { App, Button, Card, Descriptions, Empty, Skeleton, Tag } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { getProduct } from "../../api/productHandler";
import { useFetch } from "../../hooks/useFetch";
import PageHeader from "./../../components/PageHeader";
import PriceTable from "./PriceTable";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { EditOutlined, EyeOutlined } from "@ant-design/icons";
import { updateCostPrice, updateSellingPrice } from "../../api/productHandler";
import { useRefresh } from "./../../hooks/useRefresh";
import { usePermission } from "./../../hooks/usePermission";

const ProductViewPage = () => {
  const { id } = useParams();
  const { message } = App.useApp();
  const navigate = useNavigate();
  const [costPriceData, SetCostPriceData] = useState([]);
  const [sellingPriceData, SetSellingPriceData] = useState([]);
  const { key, refresh } = useRefresh();
  const { data, loading, error } = useFetch(getProduct, { id, key });
  const { check } = usePermission();
  const canEdit = check("products.edit");

  const onUpdate = async (id, newPrice, type) => {
    try {
      let res;

      switch (type) {
        case "cpd":
          res = await updateCostPrice(id, { productCost: newPrice });
          break;
        case "spd":
          res = await updateSellingPrice(id, { productPrice: newPrice });
          break;
        default:
          throw new Error("Invalid Update Type!");
      }

      if (!res.success) {
        throw new Error("Update Failed!");
      }

      refresh();
      message.success(res.message || "Price has been updated Successfully!");
    } catch (error) {
      message.error(error.message);
    }
  };

  useEffect(() => {
    if (data) {
      SetCostPriceData(data.productCostHistory);
      SetSellingPriceData(data.productPriceHistory);

      message.success("Product data loaded successfully");
    }
  }, [data, message]);

  if (loading)
    return (
      <>
        <PageHeader title={"View Product"} showBack />
        <Skeleton.Node className="min-w-full min-h-[400px]" active />
      </>
    );

  if (error)
    return (
      <>
        <PageHeader title={"View Product"} showBack />
        <Empty description={error.message} />
      </>
    );

  return (
    <div key={key}>
      <PageHeader title={"View Product"} showBack />
      <Card
        title={`${data.productName} - Product Details`}
        variant={false}
        extra={
          <>
            {canEdit && (
              <Button
                icon={<EditOutlined />}
                onClick={() => {
                  navigate(`/products/${id}/edit`);
                }}
              >
                Edit
              </Button>
            )}
            <Button
                icon={<EyeOutlined />}
                type="dashed"
                onClick={() => {
                  navigate(`/stocks/inventory/${id}/view`);
                }}
              >
                View Stock
              </Button>
          </>
        }
      >
        <div className="grid grid-cols-1 gap-6">
          {/* <div className="flex justify-center">
            <img
              src={placeholder}
              alt={data?.data?.name || "No Image"}
              className="rounded-lg shadow-md max-w-full h-auto object-cover object-center"
            />
          </div> */}

          <div>
            <Descriptions
              bordered
              column={1}
              size="middle"
              styles={{ fontWeight: "bold", width: "200px" }}
            >
              <Descriptions.Item label="Product No.">
                {data?.productNumber}
              </Descriptions.Item>
              <Descriptions.Item label="Barcode">
                {data.barcode}
              </Descriptions.Item>
              <Descriptions.Item label="Category">
                {data.category}
              </Descriptions.Item>
              <Descriptions.Item label="Cost Price">
                <div className="flex justify-between align-middle">
                  ₱
                  {Number(data.productCost.productCost.$numberDecimal).toFixed(
                    2
                  )}
                  {/* <UpdatePriceButton
                    product={data}
                    onUpdate={onUpdate}
                    title="Update Cost Price"
                  /> */}
                </div>
              </Descriptions.Item>
              <Descriptions.Item label="Selling Price">
                <div className="flex justify-between align-middle">
                  ₱
                  {Number(
                    data.productPrice.productPrice.$numberDecimal
                  ).toFixed(2)}
                  {/* <UpdatePriceButton
                    product={data}
                    onUpdate={onUpdate}
                    title="Update Selling Price"
                  /> */}
                </div>
              </Descriptions.Item>
              {/* <Descriptions.Item label="Stock Quantity">
                {data.quantity}
              </Descriptions.Item> */}
              <Descriptions.Item label="Restock Threshold">
                {data.restockThreshold}
              </Descriptions.Item>
              <Descriptions.Item label="Status">
                <Tag
                  color={data.status === "active" ? "green" : "volcano"}
                  className="capitalize"
                >
                  {data.status}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Created">
                {data?.createdBy?.fullName || "---"}
                <br />
                {dayjs(data?.createdAt).format("MM/DD/YYYY") || "---"}
              </Descriptions.Item>
              <Descriptions.Item label="Updated ">
                {data?.updatedBy?.fullName || "---"}
                <br />
                {dayjs(data?.updatedAt).format("MM/DD/YYYY") || "---"}
              </Descriptions.Item>
              <Descriptions.Item label="Description">
                {data.description || "No Description"}
              </Descriptions.Item>
              <Descriptions.Item label="Is Expirable?">
                <Tag
                  color={data.isExpirable ? "volcano" : "green"}
                  className="capitalize"
                >
                  {data.isExpirable ? "Yes" : "No"}
                </Tag>
              </Descriptions.Item>
            </Descriptions>

            {/* Price History */}
            <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-4">
              <div className="md:col-span-1">
                <PriceTable
                  title={"Cost Price History"}
                  data={costPriceData}
                  type="cpd"
                  product={data}
                  onUpdate={onUpdate}
                />
              </div>
              <div className="md:col-span-1">
                <PriceTable
                  title={"Selling Price History"}
                  data={sellingPriceData}
                  type="spd"
                  product={data}
                  onUpdate={onUpdate}
                />
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ProductViewPage;
