import { formatBytes } from "@/lib/format"

import type { Plan } from "./types"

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

/** The limits listed on a plan card. */
export function planFeatures(plan: Plan) {
  return [
    `${formatBytes(plan.storageLimitBytes)} storage`,
    `${formatBytes(plan.maxFileSizeBytes)} max file size`,
    sharedBucketsLabel(plan.maxSharedBuckets),
  ]
}
