import { formatBytes } from "@/lib/format"

import type { CurrentPlan, Plan } from "./types"

/** "standard" -> "Standard". */
export function planName(type: string) {
  return type.charAt(0).toUpperCase() + type.slice(1)
}

export function isFreePlan(plan: Pick<Plan, "priceRon">) {
  return Number(plan.priceRon) === 0
}

/** "No shared buckets", "1 shared bucket", "2 shared buckets" or "Unlimited shared buckets". */
export function sharedBucketsLabel(limit: number | null) {
  if (limit === null) return "Unlimited shared buckets"
  if (limit === 0) return "No shared buckets"
  return `${limit} shared ${limit === 1 ? "bucket" : "buckets"}`
}

/** "1 of 2 shared buckets", "3 shared buckets" on an unlimited plan, or "No shared buckets". */
export function sharedBucketsUsage(used: number, limit: number | null) {
  if (limit === null)
    return `${used} shared ${used === 1 ? "bucket" : "buckets"}`
  if (limit === 0 && used === 0) return "No shared buckets on this plan"
  return `${used} of ${limit} shared ${limit === 1 ? "bucket" : "buckets"}`
}

/**
 * "5 GB and 1 shared bucket": what the rewards bought with points add to the plan, or
 * an empty string when they add nothing.
 */
export function rewardsLabel(current: CurrentPlan) {
  const extraBytes = current.storageLimitBytes - current.plan.storageLimitBytes
  const extraBuckets =
    (current.sharedBucketLimit ?? 0) - (current.plan.maxSharedBuckets ?? 0)
  const parts = []
  if (extraBytes > 0) parts.push(formatBytes(extraBytes))
  if (extraBuckets > 0) {
    parts.push(
      `${extraBuckets} shared ${extraBuckets === 1 ? "bucket" : "buckets"}`
    )
  }
  return parts.join(" and ")
}

/** The limits listed on a plan card. */
export function planFeatures(plan: Plan) {
  return [
    `${formatBytes(plan.storageLimitBytes)} storage`,
    `${formatBytes(plan.maxFileSizeBytes)} max file size`,
    sharedBucketsLabel(plan.maxSharedBuckets),
  ]
}
