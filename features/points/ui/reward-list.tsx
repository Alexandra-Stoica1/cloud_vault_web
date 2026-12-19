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

/**
 * The rewards the API applies, cheapest first, each with what it gives and its Redeem
 * button. The others are listed by the API but cannot be redeemed yet, so they are
 * left out.
 */
export function RewardList({ rewards, balance }: RewardListProps) {
  const available = rewards.filter((reward) => reward.available)

  if (available.length === 0) {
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
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {available.map((reward) => (
        <li
          key={reward.id}
          className="flex flex-col rounded-lg border bg-card p-5"
        >
          <div className="flex items-start justify-between gap-4">
            <p className="text-sm font-medium">{reward.name}</p>
            <Badge variant="secondary">{pointsLabel(reward.costPoints)}</Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {reward.benefit} · {durationLabel(reward.durationDays)}
          </p>
          <div className="mt-auto pt-4">
            <RedeemRewardButton reward={reward} balance={balance} />
          </div>
        </li>
      ))}
    </ul>
  )
}
