import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { tokenStorage } from "../../utils/token";

export default function Header() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  const handleLogout = () => {
    tokenStorage.remove();
    clearAuth();
    navigate("/login", { replace: true });
  };

  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Welcome</h2>
        <p className="text-sm text-slate-500">{user?.email || "Authenticated User"}</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden rounded-xl bg-slate-100 px-3 py-2 text-sm text-slate-700 md:block">
          Role: <span className="font-medium capitalize">{user?.role || "staff"}</span>
        </div>

        <button
          onClick={handleLogout}
          className="rounded-xl border px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          type="button"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
