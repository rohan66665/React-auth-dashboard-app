// src/components/ProtectedRoute.js
import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const location = useLocation();

  if (!isLoggedIn) {
    console.warn("Unauthorized access blocked at:", location.pathname);
    return <Navigate to="/" replace />;
  }

  return <>{children}</>; // 👈 Fragment used to clear warning
};

export default ProtectedRoute;