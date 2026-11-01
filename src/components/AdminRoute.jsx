import { Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export function AdminRoute({ children }) {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return <p className="market-empty">Loading...</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  if (user?.role !== "admin") {
    return <Navigate to="/marketplace" replace />;
  }

  return children;
}