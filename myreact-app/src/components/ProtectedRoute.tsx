import type { JSX } from "react";
import { Navigate } from "react-router-dom";


interface Props {
  children: JSX.Element;
  role?: string;
}

export default function ProtectedRoute({ children, role }: Props) {

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // Not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Role protection
  if (role && user.role !== role) {
    return <Navigate to="/home" replace />;
  }

  return children;
}