import { logout } from "@/modules/Login/authSlice";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import ClientList from "../modules/clients/pages/ClientList";
import LoginPage from "../modules/Login";
import PeoplePage from "../modules/peoples/pages";
import AdminDashboard from "../pages/AdminDashboard";
import AgentDashboard from "../pages/AgentDashboard";
import CustomerDashboard from "../pages/CustomerDashboard";
import PrivateRoute from "./PrivateRoute";
import CompaniesPage from "../modules/companies/pages";

// Logout component
const Logout = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(logout());
  }, [dispatch]);

  return <Navigate to="/login" replace />;
};

export default function MainRouter() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/logout" element={<Logout />} />

      {/* <Route element={<PrivateRoute allowedRoles={["admin"]} />}>
        <Route path="/admin" element={<AdminDashboard />} />
      </Route> */}

      <Route element={<PrivateRoute allowedRoles={["admin"]} />}>
        <Route
          path="/admin"
          element={
            <MainLayout>
              <AdminDashboard />
            </MainLayout>
          }
        />
      </Route>

      <Route element={<PrivateRoute allowedRoles={["admin"]} />}>
        <Route
          path="/clients"
          element={
            <MainLayout>
              <ClientList />
            </MainLayout>
          }
        />
      </Route>

      <Route element={<PrivateRoute allowedRoles={["admin"]} />}>
        <Route
          path="/people"
          element={
            <MainLayout>
              <PeoplePage />
            </MainLayout>
          }
        />
      </Route>

      <Route element={<PrivateRoute allowedRoles={["admin"]} />}>
        <Route
          path="/companies"
          element={
            <MainLayout>
              <CompaniesPage />
            </MainLayout>
          }
        />
      </Route>

      <Route element={<PrivateRoute allowedRoles={["admin", "agent"]} />}>
        <Route
          path="/agent"
          element={
            <MainLayout>
              <AgentDashboard />
            </MainLayout>
          }
        />
      </Route>

      <Route
        element={<PrivateRoute allowedRoles={["admin", "agent", "customer"]} />}
      >
        <Route
          path="/customer"
          element={
            <MainLayout>
              <CustomerDashboard />
            </MainLayout>
          }
        />
      </Route>
    </Routes>
  );
}
