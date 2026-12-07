import { Navigate, Outlet } from "react-router";
import { useAuth } from "../contexts/AuthProvider";

export default function ProtectedRoute() {
  const { loggedIn } = useAuth();

  if (!loggedIn) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
