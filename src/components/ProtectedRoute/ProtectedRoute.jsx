import { Navigate } from "react-router";
import { useApp } from "../../context/AppContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useApp();
  if (loading) return <p>Loading...</p>;
  return user ? children : <Navigate to="/login" replace />;
}
