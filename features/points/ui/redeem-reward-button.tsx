"use client"

import { useState } from "react"

import { ConfirmDialog } from "@/components/confirm-dialog"
import { Button } from "@/components/ui/button"

import { redeemRewardAction } from "../actions"
import { durationPhrase, pointsLabel } from "../labels"
import type { Reward } from "../types"

type RedeemRewardButtonProps = {
  reward: Reward
  balance: number
}

/**
 * "Redeem" opens a confirm dialog that says what the reward costs and gives. The
 * button is disabled for a reward the API does not apply yet, or when the balance is
 * too low. The API checks the balance again; its message is shown in the dialog.
 */
export function RedeemRewardButton({
  reward,
  balance,
}: RedeemRewardButtonProps) {
  const [open, setOpen] = useState(false)

  if (!reward.available) {
    return (
      <Button variant="outline" className="w-full" disabled>
        Coming soon
      </Button>
    )
  }

  const missing = reward.costPoints - balance
  if (missing > 0) {
    return (
      <Button variant="outline" className="w-full" disabled>
        {pointsLabel(missing)} more needed
      </Button>
    )
  }

  return (
    <>
      <Button className="w-full" onClick={() => setOpen(true)}>
        Redeem
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title={`Redeem ${reward.name}?`}
        description={`${pointsLabel(reward.costPoints)} will be taken from your balance. ${reward.benefit} ${durationPhrase(reward.durationDays)}.`}
        confirmLabel={`Spend ${pointsLabel(reward.costPoints)}`}
        confirmVariant="default"
        onConfirm={() => redeemRewardAction(reward.id)}
      />
    </>
  )
}
