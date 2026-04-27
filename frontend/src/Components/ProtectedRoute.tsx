import { JSX } from "react";
import { Navigate } from "react-router-dom";

type ProtectedRouteProps = {
  children: JSX.Element;
  allowedRoles?: string[];
};

export const ProtectedRoute = ({
  children,
  allowedRoles = [],
}: ProtectedRouteProps) => {
  const token = localStorage.getItem("token");
  const storedRole = localStorage.getItem("role") || localStorage.getItem("userRole");
  const normalizedRole = storedRole?.toLowerCase();

  if (!token) {
    return <Navigate to="/visited/Connexion" replace />;
  }

  if (allowedRoles.length > 0 && (!normalizedRole || !allowedRoles.includes(normalizedRole))) {
    return <Navigate to="/visited/Home" replace />;
  }

  return children;
};
