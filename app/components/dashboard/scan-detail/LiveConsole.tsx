"use client";

import { useAppStore } from "../../../store/useAppStore";
import { ScanDetailData, LogSegment } from "../../../types";
import { cn } from "../../../lib/utils";
import { ChevronDown, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface LiveConsoleProps {
  data: ScanDetailData;
}

function renderSegment(segment: LogSegment, index: number) {
  switch (segment.type) {
    case "url":
      return (
        <span key={index} className="text-teal-400 underline cursor-pointer">
          {segment.text}
        </span>
      );
    case "header":
      return (
        <span
          key={index}
          className="bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded font-mono"
        >
          {segment.text}
        </span>
      );
    case "path":
      return (
        <span
          key={index}
          className="bg-teal-500/20 text-teal-400 px-1.5 py-0.5 rounded font-mono"
        >
          {segment.text}
        </span>
      );
    case "keyword":
      return (
        <span key={index} className="text-yellow-400 font-semibold">
          {segment.text}
        </span>
      );
    case "bold":
      return (
        <span key={index} className="text-red-400 font-bold">
          {segment.text}
        </span>
      );
    case "comment":
      return (
        <span key={index} className="text-yellow-300 italic">
          {segment.text}
        </span>
      );
    default:
      return (
        <span key={index} className="text-gray-300 dark:text-gray-300">
          {segment.text}
        </span>
      );
  }
}

export default function LiveConsole({ data }: LiveConsoleProps) {
  const { activeConsoleTab, setActiveConsoleTab } = useAppStore();
  const [isMinimized, setIsMinimized] = useState(false);

  const logs =
    activeConsoleTab === "activity"
      ? data.activityLogs
      : data.verificationLogs;

  return (
    <div className="flex flex-col h-full bg-white dark:bg-dark-300 rounded-xl border border-gray-200 dark:border-dark-50 overflow-hidden">
      {/* Console Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-dark-50">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              Live Scan Console
            </span>
          </div>
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-100 dark:bg-dark-50 text-xs text-gray-500 dark:text-gray-400">
            <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Running...
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-50 transition-colors"
            aria-label="Minimize console"
          >
            <ChevronDown
              className={cn(
                "w-4 h-4 text-gray-400 transition-transform",
                isMinimized && "rotate-180"
              )}
            />
          </button>
          <button
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-50 transition-colors"
            aria-label="Close console"
          >
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center px-4 border-b border-gray-200 dark:border-dark-50">
        <button
          onClick={() => setActiveConsoleTab("activity")}
          className={cn(
            "px-4 py-2.5 text-sm font-medium border-b-2 transition-colors",
            activeConsoleTab === "activity"
              ? "border-teal-500 text-teal-500"
              : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
          )}
        >
          Activity Log
        </button>
        <button
          onClick={() => setActiveConsoleTab("verification")}
          className={cn(
            "px-4 py-2.5 text-sm font-medium border-b-2 transition-colors",
            activeConsoleTab === "verification"
              ? "border-teal-500 text-teal-500"
              : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
          )}
        >
          Verification Loops
        </button>
      </div>

      {/* Console Output */}
      <AnimatePresence>
        {!isMinimized && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1 overflow-y-auto p-4 bg-gray-50 dark:bg-dark-400 console-text"
          >
            <div className="space-y-4">
              {logs.map((log, logIndex) => (
                <motion.div
                  key={logIndex}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: logIndex * 0.1 }}
                  className="leading-relaxed"
                >
                  <span className="text-gray-500 dark:text-gray-500 font-mono">
                    [{log.timestamp}]
                  </span>{" "}
                  {log.segments.map((segment, segIndex) =>
                    renderSegment(segment, segIndex)
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}