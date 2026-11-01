import { Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

export function ProtectedRoute({ children, studentOnly = false }) {
  const { user, loading, isAuthenticated, logout } = useAuth();

  if (loading) {
    return <p className="market-empty">Loading...</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  if (!user) {
    return (
      <div className="market-empty">
        <p>This account is not allowed. Please login with your college email.</p>
        <button onClick={logout}>Logout</button>
      </div>
    );
  }

  if (studentOnly && user.role === "admin") {
    return <Navigate to="/admin" replace />;
  }

  return children;
}