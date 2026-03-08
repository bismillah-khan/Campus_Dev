import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { getRoleHome } from "../auth/roles";

export function RoleBasedRoute({ allowedRoles }) {
  const user = useSelector((state) => state.auth.user);

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to={user ? getRoleHome(user.role) : "/login"} replace />;
  }

  return <Outlet />;
}
