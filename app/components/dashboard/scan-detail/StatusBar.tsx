"use client";

import { ScanDetailData } from "../../../types";

interface StatusBarProps {
  data: ScanDetailData;
}

export default function StatusBar({ data }: StatusBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between px-4 sm:px-6 py-2.5 bg-white dark:bg-dark-300 border-t border-gray-200 dark:border-dark-50 text-xs">
      {/* Left Side: Agent Info */}
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
          <span className="text-gray-500 dark:text-gray-400">
            Sub-Agents:{" "}
            <span className="font-semibold text-gray-700 dark:text-gray-300">
              {data.subAgents}
            </span>
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
          <span className="text-gray-500 dark:text-gray-400">
            Parallel Executions:{" "}
            <span className="font-semibold text-gray-700 dark:text-gray-300">
              {data.parallelExecutions}
            </span>
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
          <span className="text-gray-500 dark:text-gray-400">
            Operations:{" "}
            <span className="font-semibold text-gray-700 dark:text-gray-300">
              {data.operations}
            </span>
          </span>
        </div>
      </div>

      {/* Right Side: Severity Counts */}
      <div className="flex items-center gap-4 sm:gap-6">
        <span className="text-red-500 font-medium">
          Critical: {data.severityCounts.critical}
        </span>
        <span className="text-orange-500 font-medium">
          High: {data.severityCounts.high}
        </span>
        <span className="text-yellow-500 font-medium">
          Medium: {data.severityCounts.medium}
        </span>
        <span className="text-green-500 font-medium">
          Low: {data.severityCounts.low}
        </span>
      </div>
    </div>
  );
}