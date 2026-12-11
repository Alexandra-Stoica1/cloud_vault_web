"use client"

import { useState } from "react"

import { ConfirmDialog } from "@/components/confirm-dialog"
import { Button } from "@/components/ui/button"
import { formatMoney } from "@/lib/format"

import { changePlanAction } from "../actions"
import { isFreePlan, planName } from "../labels"
import type { Plan } from "../types"

type ChangePlanButtonProps = {
  plan: Plan
  currentPlan: Plan
}

/** What happens to the current subscription, said before the user confirms. */
function changeDescription(plan: Plan, currentPlan: Plan) {
  const endsNow = isFreePlan(currentPlan)
    ? ""
    : ` Your ${planName(currentPlan.type)} plan ends now and its remaining days are not refunded.`
  if (isFreePlan(plan)) {
    return `You move to the free plan, with its limits.${endsNow}`
  }
  return `You pay ${formatMoney(plan.priceRon)} now (simulated payment) and the ${planName(plan.type)} plan lasts 30 days.${endsNow}`
}

/**
 * "Upgrade to ..." for a more expensive plan, "Switch to ..." for a cheaper one.
 * The API refuses a plan whose limits are below what the user already uses; the
 * message is shown in the dialog.
 */
export function ChangePlanButton({ plan, currentPlan }: ChangePlanButtonProps) {
  const [open, setOpen] = useState(false)

  if (plan.id === currentPlan.id) {
    return (
      <Button variant="secondary" size="lg" className="w-full" disabled>
        Current plan
      </Button>
    )
  }

  const name = planName(plan.type)
  const isUpgrade = Number(plan.priceRon) > Number(currentPlan.priceRon)
  const verb = isUpgrade ? "Upgrade" : "Switch"

  return (
    <>
      <Button
        variant={isUpgrade ? "default" : "outline"}
        size="lg"
        className="w-full"
        onClick={() => setOpen(true)}
      >
        {verb} to {name}
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title={`${verb} to ${name}?`}
        description={changeDescription(plan, currentPlan)}
        confirmLabel={
          isFreePlan(plan)
            ? "Switch to Free"
            : `Pay ${formatMoney(plan.priceRon)}`
        }
        confirmVariant="default"
        onConfirm={() => changePlanAction(plan.id)}
      />
    </>
  )
}
