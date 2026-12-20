import type { Metadata } from "next"

import { PageHeader } from "@/components/page-header"
import { requireUser } from "@/features/auth/server/session"
import { getBuckets } from "@/features/buckets/server/queries"
import { getCurrentPlan, getPlans } from "@/features/plans/server/queries"
import { CurrentPlanCard } from "@/features/plans/ui/current-plan-card"
import { PlanCard } from "@/features/plans/ui/plan-card"
import { getTransactions } from "@/features/transactions/server/queries"
import { TransactionsTable } from "@/features/transactions/ui/transactions-table"

export const metadata: Metadata = { title: "Plans" }

export default async function PlansPage() {
  const [user, current, plans, transactions, buckets] = await Promise.all([
    requireUser(),
    getCurrentPlan(),
    getPlans(),
    getTransactions(),
    getBuckets(),
  ])
  // Part of the storage used: the shared buckets the user owns count toward the limit too.
  const sharedUsedBytes = buckets
    .filter((bucket) => bucket.isShared && bucket.owner.id === user.id)
    .reduce((total, bucket) => total + bucket.usedBytes, 0)

  return (
    <>
      <PageHeader
        title="Plans"
        description="Choose the storage and sharing limits that fit your work."
      />
      <div className="space-y-8">
        <CurrentPlanCard current={current} sharedUsedBytes={sharedUsedBytes} />
        <div className="grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} currentPlan={current.plan} />
          ))}
        </div>
        <section aria-labelledby="payment-history-title">
          <h2
            id="payment-history-title"
            className="mb-3 text-base font-semibold"
          >
            Payment history
          </h2>
          <TransactionsTable transactions={transactions} />
        </section>
      </div>
    </>
  )
}
