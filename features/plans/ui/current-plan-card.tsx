import { formatBytes, formatDate } from "@/lib/format"
import { cn } from "@/lib/utils"

import { planName } from "../labels"
import type { CurrentPlan } from "../types"

/** "1 of 2 shared buckets", "3 shared buckets" on an unlimited plan, or "No shared buckets". */
function sharedBucketsUsage(used: number, limit: number | null) {
  if (limit === null)
    return `${used} shared ${used === 1 ? "bucket" : "buckets"}`
  if (limit === 0 && used === 0) return "No shared buckets on this plan"
  return `${used} of ${limit} shared ${limit === 1 ? "bucket" : "buckets"}`
}

type CurrentPlanCardProps = {
  current: CurrentPlan
  /** Size of the shared buckets the user owns; it does not count toward the limit. */
  sharedUsedBytes: number
}

/** The user's plan, when it ends and how much of it is used. */
export function CurrentPlanCard({
  current,
  sharedUsedBytes,
}: CurrentPlanCardProps) {
  const { plan, subscription, usedBytes, sharedBuckets } = current
  const limit = plan.storageLimitBytes
  const isOver = usedBytes > limit
  const percent = isOver ? 100 : Math.round((usedBytes / limit) * 100)

  return (
    <section
      aria-labelledby="current-plan-title"
      className="rounded-lg border bg-card p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
        <div>
          <p className="text-sm text-muted-foreground">Current plan</p>
          <h2 id="current-plan-title" className="mt-1 text-lg font-semibold">
            {planName(plan.type)}
          </h2>
        </div>
        <p className="text-sm text-muted-foreground">
          {subscription
            ? `Active until ${formatDate(subscription.expiresAt)}`
            : "Free, with no end date"}
        </p>
      </div>

      <div className="mt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
          <span className="font-medium">
            {formatBytes(usedBytes)} of {formatBytes(limit)} in personal buckets
          </span>
          <span
            className={isOver ? "text-destructive" : "text-muted-foreground"}
          >
            {isOver
              ? `${formatBytes(usedBytes - limit)} over the limit`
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

      <p className="mt-4 text-sm text-muted-foreground">
        {sharedBucketsUsage(sharedBuckets, plan.maxSharedBuckets)}
        {sharedBuckets > 0 &&
          ` · ${formatBytes(sharedUsedBytes)} used, not counted toward the limit`}
      </p>
    </section>
  )
}
