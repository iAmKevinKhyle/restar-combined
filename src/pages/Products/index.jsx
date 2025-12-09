import { theme } from "antd";
import { Navigate, Route, Routes } from "react-router-dom";
import ProductTable from "./ProductTable";
import ProductAddForm from "./ProductAddForm";
import ProductEditForm from "./ProductEditForm";
import NotFound from "../../NotFound";
import ProductViewPage from "./ProductViewPage";

const Products = () => {
  const {
    token: { colorBgBase },
  } = theme.useToken();

  return (
    <div
      className="p-6 min-h-full"
      style={{ backgroundColor: colorBgBase }}
    >
      {/* todo: add cost and selling price update */}
      <Routes>
        <Route index element={<Navigate to="list" replace />} />
        <Route path="list" element={<ProductTable />} />
        <Route path="add" element={<ProductAddForm />} />
        <Route path=":id/view" element={<ProductViewPage />} />
        <Route path=":id/edit" element={<ProductEditForm />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default Products;
