import { formatBytes } from "@/lib/format"
import { cn } from "@/lib/utils"

type StorageUsageProps = {
  usedBytes: number
  /** The plan's storage plus the storage bought with points. */
  limitBytes: number
  className?: string
}

/** The text next to the bar: the space left, or how much is over the limit. */
function usageNote(usedBytes: number, limitBytes: number, percent: number) {
  if (usedBytes > limitBytes) {
    return `${formatBytes(usedBytes - limitBytes)} over the limit`
  }
  if (usedBytes === 0) return "All available"
  // 1.5 MB of 50 GB rounds to 0%, which would read as "100% available".
  if (percent < 1) return "Less than 1% used"
  return `${100 - Math.round(percent)}% available`
}

/**
 * "3.2 GB of 10 GB in your buckets" with a bar and the space left. Personal and shared
 * buckets the user owns both count. Storage above the limit, e.g. after a plan or a
 * reward expired, is shown in red.
 */
export function StorageUsage({
  usedBytes,
  limitBytes,
  className,
}: StorageUsageProps) {
  const isOver = usedBytes > limitBytes
  const percent = isOver ? 100 : (usedBytes / limitBytes) * 100
  // A few megabytes still show as a sliver, so the bar does not look empty.
  const width = usedBytes > 0 ? Math.max(percent, 1) : 0

  return (
    <div className={className}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
        <span className="font-medium">
          {formatBytes(usedBytes)} of {formatBytes(limitBytes)} in your buckets
        </span>
        <span className={isOver ? "text-destructive" : "text-muted-foreground"}>
          {usageNote(usedBytes, limitBytes, percent)}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label="Storage used"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
        aria-valuetext={`${formatBytes(usedBytes)} of ${formatBytes(limitBytes)}`}
        className="mt-2 h-2 overflow-hidden rounded-full bg-secondary"
      >
        <div
          className={cn(
            "h-full rounded-full",
            isOver ? "bg-destructive" : "bg-primary"
          )}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  )
}
