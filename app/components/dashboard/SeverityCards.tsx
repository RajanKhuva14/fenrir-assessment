"use client";

import { severityStats } from "../../data/mockData";
import { Severity } from "../../types";
import { cn } from "../../lib/utils";
import {
  ShieldAlert,
  AlertTriangle,
  AlertCircle,
  Search,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

const severityIconMap: Record<Severity, React.ElementType> = {
  Critical: ShieldAlert,
  High: AlertTriangle,
  Medium: AlertCircle,
  Low: Search,
};

const severityColorMap: Record<Severity, string> = {
  Critical: "text-red-500",
  High: "text-orange-500",
  Medium: "text-yellow-500",
  Low: "text-teal-500",
};

const severityBgMap: Record<Severity, string> = {
  Critical: "bg-red-500/10",
  High: "bg-orange-500/10",
  Medium: "bg-yellow-500/10",
  Low: "bg-teal-500/10",
};

export default function SeverityCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 px-4 sm:px-6 py-4">
      {severityStats.map((stat) => {
        const Icon = severityIconMap[stat.severity];
        return (
          <div
            key={stat.severity}
            className="bg-white dark:bg-dark-300 rounded-xl p-4 border border-gray-200 dark:border-dark-50"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {stat.severity} Severity
              </span>
              <div
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center",
                  severityBgMap[stat.severity]
                )}
              >
                <Icon
                  className={cn("w-4 h-4", severityColorMap[stat.severity])}
                />
              </div>
            </div>
            <div className="flex items-end gap-3">
              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                {stat.count}
              </span>
              <div
                className={cn(
                  "flex items-center gap-1 text-xs font-medium pb-1",
                  stat.trend === "up" ? "text-red-500" : "text-green-500"
                )}
              >
                {stat.trend === "up" ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                <span>
                  {stat.trend === "up" ? "↑" : "↓"} +{stat.change}%{" "}
                  {stat.trend === "up" ? "increase" : "decrease"} than yesterday
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}