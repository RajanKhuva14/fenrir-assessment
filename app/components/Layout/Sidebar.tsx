"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useAppStore } from "../../store/useAppStore";
import { cn } from "../../lib/utils";
import {
  LayoutDashboard,
  FolderOpen,
  Scan,
  CalendarClock,
  Bell,
  Settings,
  HelpCircle,
  ChevronRight,
  X,
} from "lucide-react";

const topNavItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Projects", href: "#", icon: FolderOpen },
  { label: "Scans", href: "#", icon: Scan },
  { label: "Schedule", href: "#", icon: CalendarClock },
];

const bottomNavItems = [
  { label: "Notifications", href: "#", icon: Bell },
  { label: "Settings", href: "#", icon: Settings },
  { label: "Support", href: "#", icon: HelpCircle },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen } = useAppStore();

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    if (href === "#") return false;
    return pathname.startsWith(href);
  };

  const isScanActive = pathname.startsWith("/scan/");

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-full flex flex-col",
          "w-[220px] bg-white dark:bg-dark-500 border-r border-gray-200 dark:border-dark-50",
          "transition-transform duration-300 ease-in-out",
          "lg:translate-x-0 lg:static lg:z-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-white/90" />
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              aps
            </span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-50"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Top Navigation */}
        <nav className="flex-1 px-3 mt-2">
          <ul className="space-y-1">
            {topNavItems.map((item) => {
              const active =
                isActive(item.href) ||
                (item.label === "Scans" && isScanActive);
              return (
                <li key={item.label}>
                  <Link
                    href={item.href === "#" ? "#" : item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                      active
                        ? "bg-teal-500 text-white shadow-lg shadow-teal-500/25"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-50 hover:text-gray-900 dark:hover:text-white"
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="my-6 border-t border-gray-200 dark:border-dark-50" />

          <ul className="space-y-1">
            {bottomNavItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-50 hover:text-gray-900 dark:hover:text-white transition-all duration-200"
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* User Profile */}
        <div className="px-3 pb-5">
          <div className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-50 transition-colors cursor-pointer">
            <div className="w-9 h-9 rounded-full bg-yellow-400 flex items-center justify-center text-sm">
              👤
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                admin@edu.com
              </p>
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                Security Lead
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
          </div>
        </div>
      </aside>
    </>
  );
}