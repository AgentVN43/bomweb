import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = ({ allowedRoles }) => {
  // const { token, user } = useSelector((state) => state.auth);

  const token =
    useSelector((state) => state.auth.token) || localStorage.getItem("token");
  const role =
    useSelector((state) => state.auth.role) || localStorage.getItem("role");

  if (!token) return <Navigate to="/login" replace />;

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;
