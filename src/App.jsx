import { useEffect, useState } from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { ConfigProvider, Layout, Spin, theme } from "antd";
import { useAuth } from "./context/AuthContext";
import Header from "./components/Header";
import SideBar from "./components/SideBar";
import CustomDrawer from "./components/Drawer";

import Dashboard from "./pages/Dashboard/";
import Users from "./pages/Users/";
import CheckoutPage from "./pages/Checkout";
import Sales from "./pages/Sales";
import Settings from "./pages/Settings";

import ContentWrapper from "./components/ContentWrapper";
import NotFound from "./NotFound";
import PageHead from "./components/PageHead";
import AuthRedirect from "./components/AuthRedirect";
import ProtectedRoute from "./components/ProtectedRoute";
import UserProfile from "./pages/Users/UserProfile";
import SystemLogin from "./pages/Auth/SystemLogin";
import Products from "./pages/Products";
import Stocks from "./pages/Stocks";
import PermissionDenied from "./PermissionDenied";
// import QrScanShareReceipt from "./pages/Checkout/QrScanShareReceipt";
// import ReceiptShareDownload from "./pages/Checkout/ReceiptShareDownload";

function App() {
  const [darkTheme, setDarkTheme] = useState(true);
  const [collapsed, setCollapsed] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  // const location = useLocation();
  // const isLoginPage = location.pathname.includes("/login");
  const { loading, isAuthenticated } = useAuth();

  const {
    token: { colorBgBase, colorBgContainer, colorPrimary, colorTextBase },
  } = theme.useToken();

  const toggleTheme = () => {
    const newTheme = !darkTheme;
    setDarkTheme(newTheme);
    localStorage.setItem("darkTheme", JSON.stringify(newTheme));
  };
  const toggleSider = () => setCollapsed(!collapsed);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--scrollbar-track",
      darkTheme ? colorTextBase : colorBgContainer
    );
    document.documentElement.style.setProperty(
      "--scrollbar-thumb",
      colorBgBase
    );
    document.documentElement.style.setProperty(
      "--scrollbar-thumb-hover",
      colorPrimary
    );

    const savedTheme = JSON.parse(localStorage.getItem("darkTheme")) || false;
    if (savedTheme !== null) setDarkTheme(savedTheme);
  }, [colorBgBase, colorBgContainer, colorPrimary, colorTextBase, darkTheme]);

  if (loading) {
    // Render a full-screen spinner or simple loading message
    return (
      <div
        className="flex justify-center items-center h-screen"
      >
        <Spin
          fullscreen
          size="large"
          tip="Restar System reloading..."
        />
      </div>
    );
  }

  return (
    <ConfigProvider
      theme={{
        algorithm: darkTheme ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: darkTheme
          ? {
              colorPrimary: "#7FD1AE",
              colorBgBase: "#0D1117",
              colorBgContainer: "#161B22",
              colorTextBase: "#E6EDF3",
              colorBorder: "#9da2a8",
              colorPrimaryActive: "#58A6FF",
              colorBgSolidActive: "#238636",
            }
          : {
              colorPrimary: "#167D62",
              colorBgBase: "#F8FAFC",
              colorBgContainer: "#FFFFFF",
              colorTextBase: "#1E293B",
              colorBorder: "#8a9096",
              colorPrimaryActive: "#0B5E4C",
              colorBgSolidActive: "#E0F2F1",
            },
        components: {
          Menu: { itemMarginInline: 6 },
          Table: { headerBg: darkTheme ? null : colorBgBase },

          Input: ({ token }) => ({
            colorBorder: token.colorBorder,
          }),
          InputNumber: ({ token }) => ({
            colorBorder: token.colorBorder,
          }),
          Select: ({ token }) => ({
            colorBorder: token.colorBorder,
          }),
          DatePicker: ({ token }) => ({
            colorBorder: token.colorBorder,
          }),
          Checkbox: ({ token }) => ({
            colorBorder: token.colorBorder,
          }),
          Button: ({ token }) => ({
            colorBorder: token.colorBorder,
          }),
        },
      }}
    >
      <PageHead />
      
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route element={<AuthRedirect />}>
          <Route
            path="/restar/login"
            element={
              <SystemLogin toggleTheme={toggleTheme} darkTheme={darkTheme} />
            }
          />

          {/* <Route path="restar/receipt/share" element={<QrScanShareReceipt />} /> */}
          {/* <Route path="restar/receipt/:id/share/download" element={<ReceiptShareDownload />} /> */}
        </Route>

        {/* SECURE APP LAYOUT (NO ProtectedRoute HERE) */}
        <Route
          path="/*"
          element={
            <Layout className="min-h-[100dvh]">
              <ContentWrapper collapsed={collapsed} isMobile={isMobile}>
                <Header
                  isMobile={isMobile}
                  drawerVisible={drawerVisible}
                  setDrawerVisible={setDrawerVisible}
                  collapsed={collapsed}
                  setCollapsed={toggleSider}
                />
                <Outlet />
              </ContentWrapper>

              <SideBar
                collapsed={collapsed}
                setIsMobile={setIsMobile}
                setCollapsed={setCollapsed}
                isMobile={isMobile}
                toggleTheme={toggleTheme}
                darkTheme={darkTheme}
              />

              {isMobile && (
                <CustomDrawer
                  setDrawerVisible={setDrawerVisible}
                  drawerVisible={drawerVisible}
                  toggleTheme={toggleTheme}
                  darkTheme={darkTheme}
                />
              )}
            </Layout>
          }
        >
          {/* PROTECTED PAGES */}
          <Route index element={<Navigate to="/dashboard" replace />} />

          {/* Dashboard */}
          <Route element={<ProtectedRoute required="dashboard" />}>
            <Route path="dashboard" element={<Dashboard />} />
          </Route>

          <Route element={<ProtectedRoute required="checkout" />}>
            <Route path="checkout" element={<CheckoutPage />} />
          </Route>

          <Route element={<ProtectedRoute required="sales" />}>
            <Route path="sales/*" element={<Sales />} />
          </Route>

          <Route element={<ProtectedRoute required="products" />}>
            <Route path="products/*" element={<Products />} />
          </Route>

          <Route element={<ProtectedRoute required="stocks" />}>
            <Route path="stocks/*" element={<Stocks />} />
          </Route>

          {/* Users */}
          <Route element={<ProtectedRoute required="users" />}>
            <Route path="users/*" element={<Users />} />
          </Route>

          {/* Settings */}
          <Route element={<ProtectedRoute required="settings" />}>
            <Route path="settings" element={<Settings />} />
          </Route>
          
          <Route path="users/profile" element={<UserProfile />} />
          <Route path="permission-denied" element={<PermissionDenied />} />
          <Route path="not-found" element={<NotFound />} />

          {/* todo: fix this its not working properly */}
          <Route path="*" element={
            isAuthenticated ? <Navigate to="/not-found" replace /> : <Navigate to="/restar/login" replace />
          } />
        </Route>
      </Routes>
    </ConfigProvider>
  );
}

export default App;
