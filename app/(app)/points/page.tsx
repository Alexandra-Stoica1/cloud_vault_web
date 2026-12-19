import type { Metadata } from "next"

import { PageHeader } from "@/components/page-header"
import {
    getPointsHistory,
    getPointsSummary,
    getRewards,
} from "@/features/points/server/queries"
import { PointsHistoryTable } from "@/features/points/ui/points-history-table"
import { PointsOverview } from "@/features/points/ui/points-overview"
import { RewardList } from "@/features/points/ui/reward-list"

export const metadata: Metadata = { title: "Points" }

export default async function PointsPage() {
  const [summary, history, rewards] = await Promise.all([
    getPointsSummary(),
    getPointsHistory(),
    getRewards(),
  ])

  return (
    <>
      <PageHeader
        title="Points"
        description="Earn points as you use CloudVault and spend them on more storage or shared buckets."
      />
      <div className="space-y-8">
        <PointsOverview summary={summary} />
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <section aria-labelledby="points-history-title" className="min-w-0">
            <h2
              id="points-history-title"
              className="mb-3 text-base font-semibold"
            >
              History
            </h2>
            <PointsHistoryTable activities={history} />
          </section>
          <section aria-labelledby="rewards-title">
            <h2 id="rewards-title" className="mb-3 text-base font-semibold">
              Rewards
            </h2>
            <RewardList rewards={rewards} balance={summary.balance} />
          </section>
        </div>
      </div>
    </>
  )
}
