"use client";

import { useAppStore } from "../../store/useAppStore";
import { Search, SlidersHorizontal, Columns3, Plus } from "lucide-react";
import toast from "react-hot-toast";
import { useState, useRef, useEffect } from "react";

export default function ScanToolbar() {
  const { searchQuery, setSearchQuery, statusFilter, setStatusFilter } =
    useAppStore();
  const [showFilter, setShowFilter] = useState(false);
  const [showColumns, setShowColumns] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);
  const columnRef = useRef<HTMLDivElement>(null);

  const { visibleColumns, setVisibleColumns } = useAppStore();

  const allColumns = [
    { key: "name", label: "Scan Name" },
    { key: "type", label: "Type" },
    { key: "status", label: "Status" },
    { key: "progress", label: "Progress" },
    { key: "vulnerabilities", label: "Vulnerability" },
    { key: "lastScan", label: "Last Scan" },
  ];

  const statuses = ["All", "Completed", "Scheduled", "Failed", "In Progress"];

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        filterRef.current &&
        !filterRef.current.contains(event.target as Node)
      ) {
        setShowFilter(false);
      }
      if (
        columnRef.current &&
        !columnRef.current.contains(event.target as Node)
      ) {
        setShowColumns(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleColumn = (key: string) => {
    if (visibleColumns.includes(key)) {
      if (visibleColumns.length > 1) {
        setVisibleColumns(visibleColumns.filter((c) => c !== key));
      }
    } else {
      setVisibleColumns([...visibleColumns, key]);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 px-4 sm:px-6 py-4">
      {/* Search Input */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search scans by name or type..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 dark:border-dark-50 bg-white dark:bg-dark-300 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
          aria-label="Search scans"
        />
      </div>

      <div className="flex items-center gap-2">
        {/* Filter Dropdown */}
        <div className="relative" ref={filterRef}>
          <button
            onClick={() => {
              setShowFilter(!showFilter);
              setShowColumns(false);
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-gray-300 dark:border-dark-50 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-50 transition-colors"
            aria-label="Filter scans"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Filter</span>
            {statusFilter !== "All" && (
              <span className="w-2 h-2 rounded-full bg-teal-500" />
            )}
          </button>

          {showFilter && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-dark-200 border border-gray-200 dark:border-dark-50 rounded-xl shadow-xl z-50 py-2">
              <p className="px-3 py-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Status
              </p>
              {statuses.map((status) => (
                <button
                  key={status}
                  onClick={() => {
                    setStatusFilter(status);
                    setShowFilter(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                    statusFilter === status
                      ? "bg-teal-500/10 text-teal-500 font-medium"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-50"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Column Toggle */}
        <div className="relative" ref={columnRef}>
          <button
            onClick={() => {
              setShowColumns(!showColumns);
              setShowFilter(false);
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-gray-300 dark:border-dark-50 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-50 transition-colors"
            aria-label="Toggle columns"
          >
            <Columns3 className="w-4 h-4" />
            <span className="hidden sm:inline">Column</span>
          </button>

          {showColumns && (
            <div className="absolute right-0 top-full mt-2 w-52 bg-white dark:bg-dark-200 border border-gray-200 dark:border-dark-50 rounded-xl shadow-xl z-50 py-2">
              <p className="px-3 py-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Visible Columns
              </p>
              {allColumns.map((col) => (
                <label
                  key={col.key}
                  className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-50 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={visibleColumns.includes(col.key)}
                    onChange={() => toggleColumn(col.key)}
                    className="w-4 h-4 rounded border-gray-300 text-teal-500 focus:ring-teal-500"
                  />
                  {col.label}
                </label>
              ))}
            </div>
          )}
        </div>

        {/* New Scan Button */}
        <button
          onClick={() =>
            toast.success("New scan created!", {
              icon: "🚀",
            })
          }
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-teal-500 text-white text-sm font-semibold hover:bg-teal-600 transition-colors shadow-lg shadow-teal-500/25"
        >
          <Plus className="w-4 h-4" />
          <span>New scan</span>
        </button>
      </div>
    </div>
  );
}