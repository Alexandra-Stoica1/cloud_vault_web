import type { NextConfig } from "next"

const isDev = process.env.NODE_ENV === "development"

/**
 * The object storage (MinIO) the browser talks to directly: uploads are sent there with
 * a presigned POST, and previews load from presigned links. Only its origin is kept.
 */
const storageOrigin = new URL(
  process.env.STORAGE_URL || "http://localhost:9000"
).origin

/**
 * Content Security Policy without nonces (see the Next.js CSP guide): Next.js needs
 * inline scripts and styles, and React needs eval in development only. Everything comes
 * from this site, except the uploads, previews and downloads of the storage.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' blob: data: ${storageOrigin}`,
  `media-src 'self' ${storageOrigin}`,
  `frame-src ${storageOrigin}`,
  `connect-src 'self' ${storageOrigin}`,
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ")

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // For older browsers that ignore frame-ancestors.
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Other sites only see the origin, not the bucket and folder ids in the path.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
]

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }]
  },
}

export default nextConfig
