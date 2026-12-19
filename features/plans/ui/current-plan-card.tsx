import { TextLink } from "@/components/text-link"
import { formatBytes, formatDate } from "@/lib/format"
import { routes } from "@/lib/routes"

import { planName, rewardsLabel, sharedBucketsUsage } from "../labels"
import type { CurrentPlan } from "../types"
import { StorageUsage } from "./storage-usage"

type CurrentPlanCardProps = {
  current: CurrentPlan
  /** Size of the shared buckets the user owns; it does not count toward the limit. */
  sharedUsedBytes: number
}

/**
 * The user's plan, when it ends and how much of it is used. The limits include the
 * rewards bought with points.
 */
export function CurrentPlanCard({
  current,
  sharedUsedBytes,
}: CurrentPlanCardProps) {
  const { plan, subscription, sharedBuckets, sharedBucketLimit } = current
  const rewards = rewardsLabel(current)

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

      <StorageUsage
        usedBytes={current.usedBytes}
        limitBytes={current.storageLimitBytes}
        className="mt-6"
      />

      <p className="mt-4 text-sm text-muted-foreground">
        {sharedBucketsUsage(sharedBuckets, sharedBucketLimit)}
        {sharedBuckets > 0 &&
          ` · ${formatBytes(sharedUsedBytes)} used, not counted toward the limit`}
      </p>
      {rewards && (
        <p className="mt-1 text-sm text-muted-foreground">
          Includes {rewards} bought with{" "}
          <TextLink href={routes.points}>points</TextLink>.
        </p>
      )}
    </section>
  )
}
