"use server"

import { revalidatePath } from "next/cache"

import { apiErrorState, type FormState } from "@/lib/forms"
import { routes } from "@/lib/routes"

import { pointsApi } from "./server/points-api"

/**
 * Spends points on a reward. Errors are shown in the confirm dialog, e.g. 400 when
 * the balance is too low.
 */
export async function redeemRewardAction(
  rewardId: string
): Promise<FormState<never>> {
  // A Server Action can be called with any value, not only from the button.
  if (typeof rewardId !== "string" || rewardId === "") {
    return { message: "Choose a reward." }
  }
  try {
    await pointsApi.redeem(rewardId)
  } catch (error) {
    return apiErrorState(error)
  }
  // The balance is on the points page and the rewards change the limits on the plans
  // page, so the whole signed-in area is refreshed.
  revalidatePath(routes.home, "layout")
  return { success: true }
}
