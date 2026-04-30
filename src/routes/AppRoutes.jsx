import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../features/auth/Login";
import ProtectedRoute from "../components/ProtectedRoute";
import VoucherList from "../features/vouchers/VoucherList";
import Dashboard from "../pages/Dashboard";
import CreateVoucher from "../pages/CreateVoucher";
import EditVoucher from "../pages/EditVoucher";
import Layout from "../components/Layout";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Login />} />

        {/* PROTECTED WITH NAVBAR */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/vouchers"
          element={
            <ProtectedRoute>
              <Layout>
                <VoucherList />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/create"
          element={
            <ProtectedRoute>
              <Layout>
                <CreateVoucher />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit/:id"
          element={
            <ProtectedRoute>
              <Layout>
                <EditVoucher />
              </Layout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}