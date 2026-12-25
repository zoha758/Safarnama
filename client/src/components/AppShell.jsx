import { Link, NavLink } from "react-router-dom";
import { LayoutGrid, Plus, Compass, LogOut } from "lucide-react";
import { useAuthStore } from "../store/authStore";

const links = [
  ["/dashboard", "My trips", LayoutGrid],
  ["/trip/new", "New trip", Plus],
  ["/ai-planner", "AI planner", Compass],
];

export default function AppShell({ children }) {
  const { user, logout } = useAuthStore();
  return (
    <div className="min-h-screen lg:pl-60">
      <aside className="hidden lg:flex fixed inset-y-0 left-0 z-50 w-60 flex-col bg-[#f1ecfc] dark:bg-[#1d1730] border-r border-primary-200 dark:border-white/10 text-primary-900 dark:text-primary-200 px-4 py-6">
        <Link to="/dashboard" className="flex items-center gap-3 px-2 mb-10">
          <img src="/logo.svg" alt="" className="w-9 h-9" />
          <span className="font-display text-xl text-primary-900 dark:text-white">Safarnama</span>
        </Link>
        <nav className="space-y-1 flex-1">
          {links.map(([to, label, Icon]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 text-sm font-medium border-l-2 ${isActive ? "border-primary-500 bg-white dark:bg-white/10 text-primary-700 dark:text-white" : "border-transparent hover:text-primary-600"}`}>
              <Icon size={17} strokeWidth={1.6} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-primary-200 dark:border-white/10 pt-4 px-2">
          <p className="text-sm font-semibold truncate">{user?.name}</p>
          <p className="text-xs opacity-70 truncate mb-3">{user?.email}</p>
          <button onClick={logout} className="flex items-center gap-2 text-sm hover:text-primary-600"><LogOut size={15} /> Sign out</button>
        </div>
      </aside>
      {children}
    </div>
  );
}
