import { ScanStatus } from "../../types";
import { cn } from "../../lib/utils";

interface ProgressBarProps {
  progress: number;
  status: ScanStatus;
  className?: string;
}

export default function ProgressBar({
  progress,
  status,
  className,
}: ProgressBarProps) {
  const barColor =
    status === "Failed"
      ? "bg-red-500"
      : status === "Completed"
      ? "bg-teal-500"
      : status === "Scheduled"
      ? "bg-yellow-500"
      : "bg-teal-500";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex-1 h-2 rounded-full bg-gray-200 dark:bg-dark-50 overflow-hidden min-w-[100px]">
        <div
          className={cn("h-full rounded-full transition-all duration-500", barColor)}
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="text-xs font-medium text-gray-600 dark:text-gray-400 min-w-[35px] text-right">
        {progress}%
      </span>
    </div>
  );
}