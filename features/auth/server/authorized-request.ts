import "server-only"

import { redirect } from "next/navigation"

import { apiRequest, type ApiRequestOptions } from "@/lib/api/client"
import { isApiError } from "@/lib/api/errors"
import { routes, sessionExpiredUrl } from "@/lib/routes"

import { getAccessToken } from "./session"

/**
 * Calls the API as the signed-in user. Without a session the user is sent to the login
 * page; when the API rejects the token (401), to /session/expired, which removes the
 * cookies first. Use it for every protected endpoint.
 */
export async function apiRequestAsUser<T>(
  path: string,
  options: Omit<ApiRequestOptions, "accessToken"> = {}
): Promise<T> {
  const accessToken = await getAccessToken()
  if (!accessToken) redirect(routes.login)

  try {
    return await apiRequest<T>(path, { ...options, accessToken })
  } catch (error) {
    if (isApiError(error, 401)) redirect(sessionExpiredUrl())
    throw error
  }
}
