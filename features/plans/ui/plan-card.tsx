import { Check } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { formatMoney } from "@/lib/format"
import { cn } from "@/lib/utils"

import { isFreePlan, planFeatures, planName } from "../labels"
import type { Plan } from "../types"
import { ChangePlanButton } from "./change-plan-button"

type PlanCardProps = {
  plan: Plan
  currentPlan: Plan
}

/** One plan with its price, its limits and the button that moves the user to it. */
export function PlanCard({ plan, currentPlan }: PlanCardProps) {
  const isCurrent = plan.id === currentPlan.id
  const titleId = `plan-${plan.id}-title`

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "flex flex-col rounded-lg border bg-card p-6",
        isCurrent && "border-primary"
      )}
    >
      <div className="flex-1">
        <div className="flex items-center justify-between gap-3">
          <h2 id={titleId} className="text-lg font-semibold">
            {planName(plan.type)}
          </h2>
          {isCurrent && <Badge variant="secondary">Current plan</Badge>}
        </div>
        <p className="mt-5 flex items-end gap-1">
          <span className="text-2xl font-semibold tracking-[-0.02em]">
            {isFreePlan(plan) ? "Free" : formatMoney(plan.priceRon)}
          </span>
          {!isFreePlan(plan) && (
            <span className="mb-1 text-xs text-muted-foreground">
              / 30 days
            </span>
          )}
        </p>
        <ul className="mt-6 space-y-3">
          {planFeatures(plan).map((feature) => (
            <li key={feature} className="flex items-center gap-3 text-sm">
              <Check aria-hidden="true" className="size-4 text-primary" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8">
        <ChangePlanButton plan={plan} currentPlan={currentPlan} />
      </div>
    </section>
  )
}
