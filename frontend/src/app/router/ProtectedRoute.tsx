import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

const FullPageLoader = () => (
  <div className="flex min-h-screen items-center justify-center bg-slate-100 text-sm text-slate-700">
    Loading...
  </div>
);

export default function ProtectedRoute() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isBootstrapping = useAuthStore((state) => state.isBootstrapping);

  if (isBootstrapping) {
    return <FullPageLoader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

