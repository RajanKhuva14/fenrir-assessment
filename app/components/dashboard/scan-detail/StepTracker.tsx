"use client";

import { cn } from "../../../lib/utils";
import { Radar, GitBranch, FlaskConical, ShieldCheck, FileText } from "lucide-react";

interface StepTrackerProps {
  steps: string[];
  activeStep: number;
}

const stepIcons = [Radar, GitBranch, FlaskConical, ShieldCheck, FileText];

export default function StepTracker({ steps, activeStep }: StepTrackerProps) {
  return (
    <div className="flex items-center gap-4 sm:gap-8 flex-wrap">
      {steps.map((step, index) => {
        const Icon = stepIcons[index] || FileText;
        const isActive = index === activeStep;
        const isCompleted = index < activeStep;

        return (
          <div key={step} className="flex flex-col items-center gap-2">
            <div
              className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300",
                isActive
                  ? "bg-teal-500 text-white shadow-lg shadow-teal-500/30"
                  : isCompleted
                  ? "bg-teal-500/20 text-teal-500"
                  : "bg-gray-200 dark:bg-dark-50 text-gray-400 dark:text-gray-500"
              )}
            >
              <Icon className="w-5 h-5" />
            </div>
            <span
              className={cn(
                "text-xs font-medium transition-colors",
                isActive
                  ? "text-teal-500"
                  : "text-gray-500 dark:text-gray-400"
              )}
            >
              {step}
            </span>
          </div>
        );
      })}
    </div>
  );
}