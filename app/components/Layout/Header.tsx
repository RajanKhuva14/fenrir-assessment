"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useAppStore } from "../../store/useAppStore";
import ThemeToggle from "../ui/ThemeToggle";
import { Menu } from "lucide-react";
import toast from "react-hot-toast";

export default function Header() {
  const pathname = usePathname();
  const { toggleSidebar } = useAppStore();

  const isScanDetail = pathname.startsWith("/scan/");

  return (
    <header className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-gray-200 dark:border-dark-50 bg-white dark:bg-dark-500">
      {/* Left: Mobile menu + Breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-50"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>

        <nav className="flex items-center gap-2 text-sm">
          <span className="font-semibold text-gray-900 dark:text-white">
            Scan
          </span>
          <span className="text-gray-400">⚙</span>
          <span className="text-gray-400">/</span>
          <span className="text-gray-500 dark:text-gray-400">
            Private Assets
          </span>
          <span className="text-gray-400">/</span>
          <Link
            href="/dashboard"
            className="text-teal-500 hover:text-teal-400 font-medium"
          >
            New Scan
          </Link>
        </nav>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        <ThemeToggle />
        <button
          onClick={() => toast.success("Report export initiated!")}
          className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg border border-gray-300 dark:border-dark-50 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-50 transition-colors"
        >
          Export Report
        </button>
        <button
          onClick={() => toast("Scan stopped!", { icon: "🛑" })}
          className="inline-flex items-center px-4 py-2 rounded-lg border border-red-500 text-sm font-medium text-red-500 hover:bg-red-500/10 transition-colors"
        >
          Stop Scan
        </button>
      </div>
    </header>
  );
}