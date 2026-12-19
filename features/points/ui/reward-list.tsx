import { Gift } from "lucide-react"

import { EmptyState } from "@/components/empty-state"
import { Badge } from "@/components/ui/badge"

import { durationLabel, pointsLabel } from "../labels"
import type { Reward } from "../types"
import { RedeemRewardButton } from "./redeem-reward-button"

type RewardListProps = {
  rewards: Reward[]
  balance: number
}

/** The rewards, cheapest first, each with what it gives and its Redeem button. */
export function RewardList({ rewards, balance }: RewardListProps) {
  if (rewards.length === 0) {
    return (
      <div className="rounded-lg border bg-card">
        <EmptyState
          icon={<Gift aria-hidden="true" />}
          title="No rewards yet"
          description="Rewards you can buy with points will appear here."
        />
      </div>
    )
  }

  return (
    <ul className="space-y-3">
      {rewards.map((reward) => (
        <li key={reward.id} className="rounded-lg border bg-card p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-medium">{reward.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {reward.benefit} · {durationLabel(reward.durationDays)}
              </p>
            </div>
            <Badge variant="secondary">{pointsLabel(reward.costPoints)}</Badge>
          </div>
          <div className="mt-4">
            <RedeemRewardButton reward={reward} balance={balance} />
          </div>
        </li>
      ))}
    </ul>
  )
}
