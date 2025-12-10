import { theme } from "antd";
import { Navigate, Route, Routes } from "react-router-dom";
import ProductTable from "./ProductTable";
import ProductAddForm from "./ProductAddForm";
import ProductEditForm from "./ProductEditForm";
import NotFound from "../../NotFound";
import ProductViewPage from "./ProductViewPage";
import ProtectedRoute from "../../components/ProtectedRoute";

const Products = () => {
  const {
    token: { colorBgBase },
  } = theme.useToken();

  const routes = [
    { path: "list", element: <ProductTable />, permission: "products.list" },
    { path: "add", element: <ProductAddForm />, permission: "products.add" },
    {
      path: ":id/view",
      element: <ProductViewPage />,
      permission: "products.view",
    },
    {
      path: ":id/edit",
      element: <ProductEditForm />,
      permission: "products.edit",
    },
  ];

  return (
    <div className="p-6 min-h-full" style={{ backgroundColor: colorBgBase }}>
      {/* todo: add cost and selling price update */}
      <Routes>
        <Route index element={<Navigate to="list" replace />} />

        {routes.map((r) => (
          <Route
            key={r.path}
            element={<ProtectedRoute required={r.permission} />}
          >
            <Route path={r.path} element={r.element} />
          </Route>
        ))}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default Products;
