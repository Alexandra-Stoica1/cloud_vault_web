"use server"

import { revalidatePath } from "next/cache"

import { apiErrorState, type FormState } from "@/lib/forms"
import { routes } from "@/lib/routes"

import { plansApi } from "./server/plans-api"

/**
 * Moves the user to another plan. Errors are shown in the confirm dialog, e.g. 400
 * when the user uses more storage or owns more shared buckets than the plan allows.
 */
export async function changePlanAction(
  planId: string
): Promise<FormState<never>> {
  try {
    await plansApi.change(planId)
  } catch (error) {
    return apiErrorState(error)
  }
  // The plan shows on several pages (home, plans), so the whole signed-in area is refreshed.
  revalidatePath(routes.home, "layout")
  return { success: true }
}
