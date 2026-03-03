"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useAppStore } from "../../store/useAppStore";
import AppLayout from "../../components/Layout/AppLayout";
import ProgressCircle from "../../components/dashboard/scan-detail/ProgressCircle";
import StepTracker from "../../components/dashboard/scan-detail/StepTracker";
import MetadataRow from "../../components/dashboard/scan-detail/MetadataRow";
import LiveConsole from "../../components/dashboard/scan-detail/LiveConsole";
import FindingLog from "../../components/dashboard/scan-detail/FindingLog";
import StatusBar from "../../components/dashboard/scan-detail/StatusBar";
import { ScanDetailSkeleton } from "../../components/ui/SkeletonLoader";
import { scanDetail } from "../../data/mockData";
import { motion } from "framer-motion";

export default function ScanDetailPage() {
  const params = useParams();
  const { theme } = useAppStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AppLayout>
      {isLoading ? (
        <ScanDetailSkeleton />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col h-full"
        >
          {/* Top Section: Progress + Steps */}
          <div className="px-4 sm:px-6 py-6">
            <div className="bg-white dark:bg-dark-300 rounded-xl border border-gray-200 dark:border-dark-50 p-6">
              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Progress Circle */}
                <ProgressCircle progress={scanDetail.progress} />

                {/* Step Tracker */}
                <StepTracker
                  steps={scanDetail.steps}
                  activeStep={scanDetail.activeStep}
                />
              </div>

              {/* Metadata Row */}
              <div className="mt-6 pt-4 border-t border-gray-200 dark:border-dark-50">
                <MetadataRow data={scanDetail} />
              </div>
            </div>
          </div>

          {/* Bottom Section: Console + Findings */}
          <div className="flex-1 px-4 sm:px-6 pb-0 min-h-0">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 h-full" style={{ minHeight: "450px" }}>
              {/* Left: Live Scan Console — 3 cols */}
              <div className="lg:col-span-3 flex flex-col min-h-[350px] lg:min-h-0">
                <LiveConsole data={scanDetail} />
              </div>

              {/* Right: Finding Log — 2 cols */}
              <div className="lg:col-span-2 flex flex-col min-h-[350px] lg:min-h-0">
                <FindingLog findings={scanDetail.findings} />
              </div>
            </div>
          </div>

          {/* Status Bar */}
          <div className="mt-4">
            <StatusBar data={scanDetail} />
          </div>
        </motion.div>
      )}
    </AppLayout>
  );
}