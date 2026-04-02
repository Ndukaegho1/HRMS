import { NavLink } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { navigationItems } from "../../utils/navigation";

export default function Sidebar() {
  const user = useAuthStore((state) => state.user);

  const filteredItems = navigationItems.filter((item) =>
    user ? item.roles.includes(user.role) : false
  );

  return (
    <aside className="hidden w-72 flex-col border-r bg-white lg:flex">
      <div className="border-b px-6 py-5">
        <h1 className="text-lg font-semibold text-slate-900">HRCS</h1>
        <p className="mt-1 text-xs text-slate-500">Hospital Remote Consultation System</p>
      </div>

      <nav className="flex-1 space-y-1 px-4 py-4">
        {filteredItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive ? "bg-[#153585] text-white" : "text-slate-700 hover:bg-slate-100"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
