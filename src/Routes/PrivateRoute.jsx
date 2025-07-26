import React from "react";
import { Navigate, useLocation } from "react-router";
import Loading from "./../Pages/Loading/Loading";
import useAuth from "../Hooks/useAuth";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  console.log(user);
  const location = useLocation();
  if (loading) {
    return <Loading></Loading>;
  }
  if (!user) {
    return <Navigate state={location.pathname} to="/auth/sign-in"></Navigate>;
  }
  return children;
};

export default PrivateRoute;
