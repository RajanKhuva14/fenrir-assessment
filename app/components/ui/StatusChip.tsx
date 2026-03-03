import { ScanStatus } from "../../types";
import { cn } from "../../lib/utils";

interface StatusChipProps {
  status: ScanStatus;
  className?: string;
}

const statusConfig: Record<
  ScanStatus,
  { bg: string; text: string; border: string }
> = {
  Completed: {
    bg: "bg-green-500/10",
    text: "text-green-500",
    border: "border-green-500/30",
  },
  Scheduled: {
    bg: "bg-gray-500/10",
    text: "text-gray-400",
    border: "border-gray-500/30",
  },
  Failed: {
    bg: "bg-red-500/10",
    text: "text-red-500",
    border: "border-red-500/30",
  },
  "In Progress": {
    bg: "bg-teal-500/10",
    text: "text-teal-500",
    border: "border-teal-500/30",
  },
};

export default function StatusChip({ status, className }: StatusChipProps) {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded text-xs font-medium border",
        config.bg,
        config.text,
        config.border,
        className
      )}
    >
      {status}
    </span>
  );
}