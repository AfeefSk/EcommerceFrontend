import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./auth";

// Guards a group of routes. The backend must check the role too; this only hides pages.
export default function RequireRole({ role }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  if (user.role !== role) return <Navigate to={user.role === "ADMIN" ? "/admin" : "/"} replace />;
  return <Outlet />;
}
