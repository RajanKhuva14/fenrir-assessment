"use client";

import { useAppStore } from "../../store/useAppStore";
import { Moon, Sun } from "lucide-react";
import { cn } from "../../lib/utils";

export default function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useAppStore();

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "relative flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-300",
        "hover:bg-gray-200 dark:hover:bg-dark-50",
        "focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-dark-500",
        className
      )}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 text-yellow-400 transition-transform duration-300 hover:rotate-45" />
      ) : (
        <Moon className="w-5 h-5 text-gray-700 transition-transform duration-300 hover:-rotate-12" />
      )}
    </button>
  );
}