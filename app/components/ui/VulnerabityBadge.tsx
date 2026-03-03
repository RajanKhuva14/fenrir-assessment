import { VulnerabilityCount } from "../../types";
import { cn } from "../../lib/utils";

interface VulnerabilityBadgesProps {
  vulnerabilities: VulnerabilityCount;
  className?: string;
}

const badgeColors = {
  critical: "bg-red-500",
  high: "bg-orange-500",
  medium: "bg-yellow-500",
  low: "bg-green-500",
};

export default function VulnerabilityBadges({
  vulnerabilities,
  className,
}: VulnerabilityBadgesProps) {
  const entries = Object.entries(vulnerabilities).filter(
    ([, count]) => count > 0
  );

  if (entries.length === 0) return <span className="text-gray-500">—</span>;

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      {entries.map(([key, count]) => (
        <span
          key={key}
          className={cn(
            "inline-flex items-center justify-center min-w-[28px] h-7 px-1.5 rounded-md text-xs font-bold text-white",
            badgeColors[key as keyof typeof badgeColors]
          )}
          title={`${key}: ${count}`}
        >
          {count}
        </span>
      ))}
    </div>
  );
}