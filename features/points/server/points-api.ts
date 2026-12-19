import "server-only"

import { apiRequestAsUser } from "@/features/auth/server/authorized-request"

import type {
    PointsActivity,
    PointsSummary,
    Redemption,
    Reward,
} from "../types"

// Response bodies of the FastAPI /api/points endpoints.
type PointsSummaryDto = {
  balance: number
  current_streak: number
  longest_streak: number
  last_login_date: string | null
}

type PointsActivityDto = {
  kind: "earned" | "spent"
  rule_id: string
  description: string
  points: number
  created_at: string
  expires_at: string | null
}

type RewardDto = {
  id: string
  description: string
  cost_points: number
  benefit_description: string
  duration_days: number | null
  available: boolean
}

type RedemptionDto = {
  id: string
  reward_id: string
  points_spent: number
  created_at: string
  expires_at: string | null
  balance: number
}

function toActivity(dto: PointsActivityDto): PointsActivity {
  return {
    kind: dto.kind,
    ruleId: dto.rule_id,
    description: dto.description,
    points: dto.points,
    createdAt: dto.created_at,
    expiresAt: dto.expires_at,
  }
}

function toReward(dto: RewardDto): Reward {
  return {
    id: dto.id,
    name: dto.description,
    benefit: dto.benefit_description,
    costPoints: dto.cost_points,
    durationDays: dto.duration_days,
    available: dto.available,
  }
}

/** Typed wrappers around /api/points, called as the signed-in user. */
export const pointsApi = {
  /** The balance and the login streak. */
  async summary(): Promise<PointsSummary> {
    const dto = await apiRequestAsUser<PointsSummaryDto>("/api/points/me")
    return {
      balance: dto.balance,
      currentStreak: dto.current_streak,
      longestStreak: dto.longest_streak,
      lastLoginDate: dto.last_login_date,
    }
  },

  /** The points earned and spent, newest first. */
  async history(): Promise<PointsActivity[]> {
    const dtos = await apiRequestAsUser<PointsActivityDto[]>(
      "/api/points/me/history"
    )
    return dtos.map(toActivity)
  },

  /** Every reward, cheapest first (the API sorts them by cost). */
  async rewards(): Promise<Reward[]> {
    const dtos = await apiRequestAsUser<RewardDto[]>("/api/points/rewards")
    return dtos.map(toReward)
  },

  /**
   * Spends points on a reward. The API checks the balance and refuses a reward it
   * does not apply yet (400) or an unknown one (404).
   */
  async redeem(rewardId: string): Promise<Redemption> {
    const dto = await apiRequestAsUser<RedemptionDto>(
      "/api/points/me/redemptions",
      { method: "POST", body: { reward_id: rewardId } }
    )
    return {
      id: dto.id,
      rewardId: dto.reward_id,
      pointsSpent: dto.points_spent,
      createdAt: dto.created_at,
      expiresAt: dto.expires_at,
      balance: dto.balance,
    }
  },
}
