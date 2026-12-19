import { TextLink } from "@/components/text-link"
import {
    planName,
    rewardsLabel,
    sharedBucketsUsage,
} from "@/features/plans/labels"
import type { CurrentPlan } from "@/features/plans/types"
import { StorageUsage } from "@/features/plans/ui/storage-usage"
import { routes } from "@/lib/routes"

/** The storage and shared buckets used out of the plan, with the rewards it includes. */
export function StorageCard({ current }: { current: CurrentPlan }) {
  const rewards = rewardsLabel(current)

  return (
    <section
      aria-labelledby="storage-title"
      className="h-full rounded-lg border bg-card p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
        <div>
          <p className="text-sm text-muted-foreground">Storage</p>
          <h2 id="storage-title" className="mt-1 text-lg font-semibold">
            {planName(current.plan.type)} plan
          </h2>
        </div>
        <TextLink href={routes.plans} className="text-sm">
          Change plan
        </TextLink>
      </div>

      <StorageUsage
        usedBytes={current.usedBytes}
        limitBytes={current.storageLimitBytes}
        className="mt-6"
      />

      <p className="mt-4 text-sm text-muted-foreground">
        {sharedBucketsUsage(current.sharedBuckets, current.sharedBucketLimit)}
        {rewards && (
          <>
            {` · includes ${rewards} from `}
            <TextLink href={routes.points}>points</TextLink>
          </>
        )}
      </p>
    </section>
  )
}
