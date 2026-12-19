"use server"

import { revalidatePath } from "next/cache"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

import { clearSessionCookies } from "@/features/auth/server/session-cookies"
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

/**
 * Deletes the signed-in user's account and signs them out. The API has already revoked
 * every refresh token, so only the cookies are removed here.
 */
export async function deleteAccountAction(): Promise<FormState<never>> {
  try {
    await settingsApi.deleteAccount()
  } catch (error) {
    return apiErrorState(error)
  }
  clearSessionCookies(await cookies())
  // redirect() throws, so it must stay outside the try block.
  redirect(routes.login)
}
