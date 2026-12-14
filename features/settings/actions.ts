"use server"

import { revalidatePath } from "next/cache"

import { apiErrorState, type FormState } from "@/lib/forms"
import { routes } from "@/lib/routes"

import { settingsApi } from "./server/settings-api"

/**
 * Turns deduplication on or off. It applies to the uploads confirmed from now on;
 * files already uploaded stay as they are.
 */
export async function setDedupAction(
  enabled: boolean
): Promise<FormState<never>> {
  // A Server Action can be called with any value, not only from the switch.
  if (typeof enabled !== "boolean") {
    return { message: "Choose on or off." }
  }
  try {
    await settingsApi.update({ dedupEnabled: enabled })
  } catch (error) {
    return apiErrorState(error)
  }
  revalidatePath(routes.settings)
  return { success: true }
}
