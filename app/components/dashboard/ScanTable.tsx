"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
    import { useAppStore } from "../../store/useAppStore";
import { scanEntries } from "../../data/mockData";
import StatusChip from "../../components/ui/StatusChip";
import VulnerabilityBadges from "../ui/VulnerabityBadge";
import ProgressBar from "../../components/ui/ProgressBar";
import { TableSkeleton } from "../../components/ui/SkeletonLoader";
import { ChevronLeft, ChevronRight } from "lucide-react";
    import { cn } from "../../lib/utils";
import { motion } from "framer-motion";

const ITEMS_PER_PAGE = 10;

export default function ScanTable() {
  const router = useRouter();
  const { searchQuery, statusFilter, visibleColumns, isLoading, setIsLoading } =
    useAppStore();
  const [currentPage, setCurrentPage] = useState(1);

  // Simulate loading
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, [setIsLoading]);

  const filteredScans = useMemo(() => {
    return scanEntries.filter((scan) => {
      const matchSearch =
        scan.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scan.type.toLowerCase().includes(searchQuery.toLowerCase());
      const matchStatus =
        statusFilter === "All" || scan.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [searchQuery, statusFilter]);

  const totalPages = Math.ceil(filteredScans.length / ITEMS_PER_PAGE);
  const paginatedScans = filteredScans.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Reset page when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter]);

  if (isLoading) return <TableSkeleton />;

  return (
    <div className="px-4 sm:px-6">
      <div className="bg-white dark:bg-dark-300 rounded-xl border border-gray-200 dark:border-dark-50 overflow-hidden">
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-dark-50">
                {visibleColumns.includes("name") && (
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Scan Name
                  </th>
                )}
                {visibleColumns.includes("type") && (
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Type
                  </th>
                )}
                {visibleColumns.includes("status") && (
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                )}
                {visibleColumns.includes("progress") && (
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Progress
                  </th>
                )}
                {visibleColumns.includes("vulnerabilities") && (
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Vulnerability
                  </th>
                )}
                {visibleColumns.includes("lastScan") && (
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Last Scan
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {paginatedScans.length === 0 ? (
                <tr>
                  <td
                    colSpan={visibleColumns.length}
                    className="text-center py-12 text-gray-500 dark:text-gray-400"
                  >
                    No scans found matching your criteria.
                  </td>
                </tr>
              ) : (
                paginatedScans.map((scan, index) => (
                  <motion.tr
                    key={scan.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => router.push(`/scan/${scan.id}`)}
                    className={cn(
                      "border-b border-gray-100 dark:border-dark-50 cursor-pointer transition-colors",
                      "hover:bg-gray-50 dark:hover:bg-dark-200"
                    )}
                    role="link"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") router.push(`/scan/${scan.id}`);
                    }}
                    aria-label={`View scan details for ${scan.name}`}
                  >
                    {visibleColumns.includes("name") && (
                      <td className="px-4 py-3.5 text-sm font-medium text-gray-900 dark:text-white whitespace-nowrap">
                        {scan.name}
                      </td>
                    )}
                    {visibleColumns.includes("type") && (
                      <td className="px-4 py-3.5 text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
                        {scan.type}
                      </td>
                    )}
                    {visibleColumns.includes("status") && (
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <StatusChip status={scan.status} />
                      </td>
                    )}
                    {visibleColumns.includes("progress") && (
                      <td className="px-4 py-3.5 whitespace-nowrap min-w-[180px]">
                        <ProgressBar
                          progress={scan.progress}
                          status={scan.status}
                        />
                      </td>
                    )}
                    {visibleColumns.includes("vulnerabilities") && (
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <VulnerabilityBadges
                          vulnerabilities={scan.vulnerabilities}
                        />
                      </td>
                    )}
                    {visibleColumns.includes("lastScan") && (
                      <td className="px-4 py-3.5 text-sm text-gray-500 dark:text-gray-400 text-right whitespace-nowrap">
                        {scan.lastScan}
                      </td>
                    )}
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 dark:border-dark-50">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Showing {paginatedScans.length} of {filteredScans.length} Scans
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-gray-300 dark:border-dark-50 disabled:opacity-30 hover:bg-gray-100 dark:hover:bg-dark-50 transition-colors"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
            <button
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
              disabled={currentPage === totalPages || totalPages === 0}
              className="p-1.5 rounded-lg border border-gray-300 dark:border-dark-50 disabled:opacity-30 hover:bg-gray-100 dark:hover:bg-dark-50 transition-colors"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}