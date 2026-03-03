"use client";

import { Finding } from "../../../types";
import SeverityBadge from "../../ui/SeverityBadge";
import { motion } from "framer-motion";

interface FindingLogProps {
  findings: Finding[];
}

export default function FindingLog({ findings }: FindingLogProps) {
  return (
    <div className="flex flex-col h-full bg-white dark:bg-dark-300 rounded-xl border border-gray-200 dark:border-dark-50 overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200 dark:border-dark-50">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
          Finding Log
        </h3>
      </div>

      {/* Findings List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {findings.map((finding, index) => (
          <motion.div
            key={finding.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            className="bg-gray-50 dark:bg-dark-200 rounded-lg p-4 border border-gray-200 dark:border-dark-50 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-200 cursor-pointer group"
          >
            {/* Top Row: Badge + Timestamp */}
            <div className="flex items-center justify-between mb-2.5">
              <SeverityBadge severity={finding.severity} />
              <span className="text-xs text-gray-400 dark:text-gray-500 font-mono">
                {finding.timestamp}
              </span>
            </div>

            {/* Title */}
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-teal-500 transition-colors">
              {finding.title}
            </h4>

            {/* Endpoint */}
            <p className="text-xs text-teal-500 font-mono mb-2">
              {finding.endpoint}
            </p>

            {/* Description */}
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              {finding.description}
            </p>
          </motion.div>
        ))}

        {findings.length === 0 && (
          <div className="flex items-center justify-center py-12 text-gray-400 dark:text-gray-500 text-sm">
            No findings detected yet.
          </div>
        )}
      </div>
    </div>
  );
}