import type { Metadata } from "next"

import { PageHeader } from "@/components/page-header"
import { getCurrentPlan, getPlans } from "@/features/plans/server/queries"
import { CurrentPlanCard } from "@/features/plans/ui/current-plan-card"
import { PlanCard } from "@/features/plans/ui/plan-card"

export const metadata: Metadata = { title: "Plans" }

export default async function PlansPage() {
  const [current, plans] = await Promise.all([getCurrentPlan(), getPlans()])

  return (
    <>
      <PageHeader
        title="Plans"
        description="Choose the storage and sharing limits that fit your work."
      />
      <div className="space-y-8">
        <CurrentPlanCard current={current} />
        <div className="grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} currentPlan={current.plan} />
          ))}
        </div>
      </div>
    </>
  )
}
