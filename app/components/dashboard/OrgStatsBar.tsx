"use client";

import { orgStats } from "../../data/mockData";
import { Clock } from "lucide-react";

export default function OrgStatsBar() {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-4 sm:px-6 py-3 bg-white dark:bg-dark-300 border-b border-gray-200 dark:border-dark-50 text-sm">
      <div className="flex items-center gap-2">
        <span className="text-gray-500 dark:text-gray-400">Org:</span>
        <span className="font-semibold text-gray-900 dark:text-white">
          {orgStats.org}
        </span>
      </div>
      <div className="hidden sm:block w-px h-5 bg-gray-300 dark:bg-dark-50" />
      <div className="flex items-center gap-2">
        <span className="text-gray-500 dark:text-gray-400">Owner:</span>
        <span className="font-semibold text-gray-900 dark:text-white">
          {orgStats.owner}
        </span>
      </div>
      <div className="hidden sm:block w-px h-5 bg-gray-300 dark:bg-dark-50" />
      <div className="flex items-center gap-2">
        <span className="text-gray-500 dark:text-gray-400">Total Scans:</span>
        <span className="font-semibold text-gray-900 dark:text-white">
          {orgStats.totalScans}
        </span>
      </div>
      <div className="hidden sm:block w-px h-5 bg-gray-300 dark:bg-dark-50" />
      <div className="flex items-center gap-2">
        <span className="text-gray-500 dark:text-gray-400">Scheduled:</span>
        <span className="font-semibold text-gray-900 dark:text-white">
          {orgStats.scheduled}
        </span>
      </div>
      <div className="hidden sm:block w-px h-5 bg-gray-300 dark:bg-dark-50" />
      <div className="flex items-center gap-2">
        <span className="text-gray-500 dark:text-gray-400">Rescans:</span>
        <span className="font-semibold text-gray-900 dark:text-white">
          {orgStats.rescans}
        </span>
      </div>
      <div className="hidden sm:block w-px h-5 bg-gray-300 dark:bg-dark-50" />
      <div className="flex items-center gap-2">
        <span className="text-gray-500 dark:text-gray-400">Failed Scans:</span>
        <span className="font-semibold text-gray-900 dark:text-white">
          {orgStats.failedScans}
        </span>
      </div>
      <div className="hidden sm:block w-px h-5 bg-gray-300 dark:bg-dark-50" />
      <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 ml-auto">
        <Clock className="w-4 h-4 text-teal-500" />
        <span>{orgStats.lastUpdated}</span>
      </div>
    </div>
  );
}