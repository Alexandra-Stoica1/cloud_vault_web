import "server-only"

import { apiRequestAsUser } from "@/features/auth/server/authorized-request"

import type { CurrentPlan, Plan } from "../types"

// Response bodies of the FastAPI /api/tiers and /api/subscriptions endpoints.
type TierDto = {
  id: string
  type: string
  storage_limit_bytes: number
  price_ron: string
  max_file_size_bytes: number
  max_shared_buckets: number | null
  description: string | null
}

type CurrentPlanDto = {
  tier: TierDto
  subscription: { id: string; started_at: string; expires_at: string } | null
  used_bytes: number
  shared_buckets: number
  storage_limit_bytes: number
  shared_bucket_limit: number | null
}

function toPlan(dto: TierDto): Plan {
  return {
    id: dto.id,
    type: dto.type,
    priceRon: dto.price_ron,
    storageLimitBytes: dto.storage_limit_bytes,
    maxFileSizeBytes: dto.max_file_size_bytes,
    maxSharedBuckets: dto.max_shared_buckets,
  }
}

function toCurrentPlan(dto: CurrentPlanDto): CurrentPlan {
  return {
    plan: toPlan(dto.tier),
    subscription: dto.subscription && {
      id: dto.subscription.id,
      startedAt: dto.subscription.started_at,
      expiresAt: dto.subscription.expires_at,
    },
    usedBytes: dto.used_bytes,
    sharedBuckets: dto.shared_buckets,
    storageLimitBytes: dto.storage_limit_bytes,
    sharedBucketLimit: dto.shared_bucket_limit,
  }
}

/** Typed wrappers around /api/tiers and /api/subscriptions, called as the signed-in user. */
export const plansApi = {
  /** Every plan, cheapest first (the API sorts them by price). */
  async list(): Promise<Plan[]> {
    const dtos = await apiRequestAsUser<TierDto[]>("/api/tiers")
    return dtos.map(toPlan)
  },

  /**
   * The user's plan, its subscription, the storage and shared buckets used, and the
   * limits with the rewards bought with points.
   */
  async current(): Promise<CurrentPlan> {
    return toCurrentPlan(
      await apiRequestAsUser<CurrentPlanDto>("/api/subscriptions/me")
    )
  },

  /**
   * Moves the user to another plan. A paid plan is bought at once (the payment is
   * simulated by the API) and lasts 30 days; the free plan ends the subscription.
   */
  async change(planId: string): Promise<CurrentPlan> {
    const dto = await apiRequestAsUser<CurrentPlanDto>("/api/subscriptions", {
      method: "POST",
      body: { tier_id: planId },
    })
    return toCurrentPlan(dto)
  },
}
