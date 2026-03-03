import { cn } from "../../lib/utils";

interface SkeletonProps {
  className?: string;
  variant?: "text" | "rect" | "circle";
}

export default function Skeleton({
  className,
  variant = "rect",
}: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse bg-gray-200 dark:bg-dark-50",
        variant === "circle" && "rounded-full",
        variant === "text" && "rounded h-4",
        variant === "rect" && "rounded-lg",
        className
      )}
    />
  );
}

export function TableSkeleton() {
  return (
    <div className="space-y-3 p-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="flex items-center gap-4">
          <Skeleton className="h-5 w-32" variant="text" />
          <Skeleton className="h-5 w-20" variant="text" />
          <Skeleton className="h-6 w-24" variant="rect" />
          <Skeleton className="h-3 w-28 flex-1" variant="rect" />
          <div className="flex gap-1">
            <Skeleton className="h-7 w-7" variant="rect" />
            <Skeleton className="h-7 w-7" variant="rect" />
            <Skeleton className="h-7 w-7" variant="rect" />
            <Skeleton className="h-7 w-7" variant="rect" />
          </div>
          <Skeleton className="h-5 w-14" variant="text" />
        </div>
      ))}
    </div>
  );
}

export function ScanDetailSkeleton() {
  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center gap-8">
        <Skeleton className="h-28 w-28" variant="circle" />
        <div className="flex gap-8 flex-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <Skeleton className="h-12 w-12" variant="circle" />
              <Skeleton className="h-4 w-16" variant="text" />
            </div>
          ))}
        </div>
      </div>
      <div className="flex gap-6">
        {Array.from({ length: 7 }).map((_, i) => (
          <Skeleton key={i} className="h-5 w-24" variant="text" />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-5 w-full" variant="text" />
          ))}
        </div>
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-32 w-full" variant="rect" />
          ))}
        </div>
      </div>
    </div>
  );
}