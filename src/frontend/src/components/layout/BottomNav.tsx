import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  Bookmark,
  LayoutDashboard,
  Package,
  TrendingUp,
  Users,
} from "lucide-react";

const navItems = [
  { to: "/dashboard", label: "Home", icon: LayoutDashboard },
  { to: "/products", label: "Products", icon: Package },
  { to: "/stock", label: "Stock", icon: BarChart3 },
  { to: "/trending", label: "Trending", icon: TrendingUp },
  { to: "/shortlist", label: "Saved", icon: Bookmark },
  { to: "/network", label: "Network", icon: Users },
];

export default function BottomNav() {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 gradient-maroon bottom-nav-safe shadow-maroon-glow"
      style={{ borderTop: "1px solid oklch(0.75 0.16 55 / 0.25)" }}
    >
      <div className="max-w-2xl mx-auto flex items-stretch py-1">
        {navItems.map(({ to, label, icon: Icon }) => {
          const isActive =
            currentPath === to ||
            (to !== "/dashboard" && currentPath.startsWith(to));
          return (
            <Link
              key={to}
              to={to}
              data-ocid={`nav.${label.toLowerCase()}.link`}
              className={`flex-1 flex flex-col items-center justify-center py-2 gap-0.5 transition-all duration-200 min-h-[56px] ${
                isActive ? "text-saffron" : "text-ivory/55 hover:text-ivory/90"
              }`}
            >
              <div
                className={`relative flex items-center justify-center transition-all duration-200 ${
                  isActive
                    ? "bg-saffron/25 rounded-xl px-3 py-1.5 shadow-sm"
                    : "px-3 py-1.5"
                }`}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
              </div>
              <span
                className={`text-[10px] font-body font-semibold tracking-wide leading-none ${
                  isActive ? "text-saffron" : ""
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
