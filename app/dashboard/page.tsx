"use client";

import { useEffect } from "react";
import { useAppStore } from "../store/useAppStore";
import AppLayout from "../components/Layout/AppLayout";
import OrgStatsBar from "../components/dashboard/OrgStatsBar";
import SeverityCards from "../components/dashboard/SeverityCards";
import ScanToolbar from "../components/dashboard/ScanToolbar";
import ScanTable from "../components/dashboard/ScanTable";
import { motion } from "framer-motion";

export default function DashboardPage() {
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
    <AppLayout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="pb-6"
      >
        {/* Org Stats Bar */}
        <OrgStatsBar />

        {/* Severity Cards */}
        <SeverityCards />

        {/* Toolbar */}
        <ScanToolbar />

        {/* Scan Table */}
        <ScanTable />
      </motion.div>
    </AppLayout>
  );
}