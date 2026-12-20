import { NextResponse, type NextRequest } from "next/server"

import { authApi } from "@/features/auth/server/auth-api"
import {
  clearSessionCookies,
  readSessionTokens,
} from "@/features/auth/server/session-cookies"
import { isApiError } from "@/lib/api/errors"
import { NEXT_PARAM, loginUrl, safeRedirectPath } from "@/lib/routes"

/**
 * GET /session/expired?next=<path>: pages and API calls come here when the API rejects
 * the access token (401), e.g. the user was deleted or JWT_SECRET_KEY changed. A page
 * cannot change cookies, so this route removes them and opens the login page; without
 * it the proxy would still see the cookie and send the user back, in a loop.
 *
 * Only a rejected access token ends the session. A link from another site cannot cause
 * that: a valid token is accepted, and without an access cookie nothing is revoked.
 */
export async function GET(request: NextRequest) {
  const next = safeRedirectPath(request.nextUrl.searchParams.get(NEXT_PARAM))
  const { accessToken, refreshToken } = readSessionTokens(request.cookies)

  // The app sends users here only with an access cookie the API rejected. Without one,
  // e.g. a link opened after the access cookie expired, the session stays: the next
  // page renews it with the refresh token (proxy) or asks the user to sign in.
  if (!accessToken) return NextResponse.redirect(new URL(next, request.url))

  // Check the token again, so a link to this page cannot sign out a valid session.
  try {
    await authApi.me(accessToken)
    return NextResponse.redirect(new URL(next, request.url))
  } catch (error) {
    // Other errors (e.g. the API is down) show the error page and keep the session.
    if (!isApiError(error, 401)) throw error
  }

  if (refreshToken) {
    // Revoke the refresh token too; the session ends locally even if this fails.
    await authApi.logout(refreshToken).catch(() => undefined)
  }
  const response = NextResponse.redirect(new URL(loginUrl(next), request.url))
  clearSessionCookies(response.cookies)
  return response
}