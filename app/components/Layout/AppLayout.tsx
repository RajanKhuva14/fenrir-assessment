"use client";

import { useEffect } from "react";
import { useAppStore } from "../../store/useAppStore";
import Sidebar from "./Sidebar";
import Header from "./Header";
import ToastProvider from "../../components/ui/Toast";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { theme } = useAppStore();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-dark-500">
      <ToastProvider />
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-dark-400">
          {children}
        </main>
      </div>
    </div>
  );
}