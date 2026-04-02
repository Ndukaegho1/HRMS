import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { UserRole } from "../../types/auth";

interface RoleRouteProps {
  allowedRoles: UserRole[];
}

const FullPageLoader = () => (
  <div className="flex min-h-screen items-center justify-center bg-slate-100 text-sm text-slate-700">
    Loading...
  </div>
);

export default function RoleRoute({ allowedRoles }: RoleRouteProps) {
  const user = useAuthStore((state) => state.user);
  const isBootstrapping = useAuthStore((state) => state.isBootstrapping);

  if (isBootstrapping) {
    return <FullPageLoader />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}

