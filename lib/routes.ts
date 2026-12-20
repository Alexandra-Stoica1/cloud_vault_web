/** The query parameter with the folder open on the bucket page. */
export const FOLDER_PARAM = "folder"

export const routes = {
  home: "/",
  login: "/login",
  register: "/register",
  buckets: "/buckets",
  plans: "/plans",
  points: "/points",
  settings: "/settings",
  /** Removes the cookies of a session the API rejected, then opens the login page. */
  sessionExpired: "/session/expired",
  /** The bucket page; with a folder id it opens that folder. */
  bucket: (bucketId: string, folderId?: string | null) => {
    const path = `/buckets/${encodeURIComponent(bucketId)}`
    return folderId
      ? `${path}?${FOLDER_PARAM}=${encodeURIComponent(folderId)}`
      : path
  },
} as const

/** Pages for visitors who are not signed in. Signed-in users are sent to the home page. */
export const guestOnlyRoutes: readonly string[] = [
  routes.login,
  routes.register,
]

/** The query parameter that remembers where to go back after signing in. */
export const NEXT_PARAM = "next"

/** Only used to parse a path; never requested. */
const PARSE_BASE = "http://cloudvault.invalid"

/**
 * Only allow redirects to a path on this site; anything else falls back to the home
 * page. The path is parsed the way the browser will read it, so tricks that look like
 * a path but point to another domain are caught: "//evil.com", "/\evil.com", "/\t/evil.com"
 * (browsers drop tabs and newlines) or "/.//evil.com" (it becomes "//evil.com").
 */
export function safeRedirectPath(
  value: unknown,
  fallback: string = routes.home
) {
  if (typeof value !== "string" || !value.startsWith("/")) return fallback

  let url: URL
  try {
    url = new URL(value, PARSE_BASE)
  } catch {
    return fallback
  }
  if (url.origin !== PARSE_BASE) return fallback

  // The normalised path, the one the browser would open.
  const path = url.pathname + url.search + url.hash
  // "/.//evil.com" normalises to "//evil.com", which is another domain again.
  return path.startsWith("//") ? fallback : path
}

/** "/login?next=/buckets" for a page that needs a signed-in user. */
export function loginUrl(nextPath?: string) {
  if (!nextPath || nextPath === routes.home) return routes.login
  return `${routes.login}?${NEXT_PARAM}=${encodeURIComponent(nextPath)}`
}

/** "/session/expired?next=/buckets" when the API rejected the session (401). */
export function sessionExpiredUrl(nextPath?: string) {
  if (!nextPath || nextPath === routes.home) return routes.sessionExpired
  return `${routes.sessionExpired}?${NEXT_PARAM}=${encodeURIComponent(nextPath)}`
}
