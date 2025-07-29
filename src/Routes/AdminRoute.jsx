import React from "react";
import { Navigate } from "react-router";
import Loading from "../Pages/Loading/Loading";
import useRole from "../Hooks/useRole";

const AdminRoute = ({ children }) => {
  const [role, isRoleLoading] = useRole();

  if (isRoleLoading) {
    return <Loading></Loading>;
  }
  if (role === "Admin") return children;
  return <Navigate to="/"></Navigate>;
};

export default AdminRoute;
