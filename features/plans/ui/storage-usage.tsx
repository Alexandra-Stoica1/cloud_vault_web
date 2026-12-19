import { formatBytes } from "@/lib/format"
import { cn } from "@/lib/utils"

type StorageUsageProps = {
  usedBytes: number
  /** The plan's storage plus the storage bought with points. */
  limitBytes: number
  className?: string
}

/**
 * "3.2 GB of 10 GB in personal buckets" with a bar and the space left. Storage above
 * the limit, e.g. after a plan or a reward expired, is shown in red.
 */
export function StorageUsage({
  usedBytes,
  limitBytes,
  className,
}: StorageUsageProps) {
  const isOver = usedBytes > limitBytes
  const percent = isOver ? 100 : Math.round((usedBytes / limitBytes) * 100)

  return (
    <div className={className}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
        <span className="font-medium">
          {formatBytes(usedBytes)} of {formatBytes(limitBytes)} in personal
          buckets
        </span>
        <span className={isOver ? "text-destructive" : "text-muted-foreground"}>
          {isOver
            ? `${formatBytes(usedBytes - limitBytes)} over the limit`
            : `${100 - percent}% available`}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label="Storage used"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="mt-2 h-2 overflow-hidden rounded-full bg-secondary"
      >
        <div
          className={cn(
            "h-full rounded-full",
            isOver ? "bg-destructive" : "bg-primary"
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
