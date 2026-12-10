import { Navigate, Outlet } from "react-router";
import { useAuth } from "../AuthProvider/AuthProvider";

export default function ProtectedRoute() {
  const { loggedIn } = useAuth();

  if (!loggedIn) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
