const SIZE_UNITS = ["B", "KB", "MB", "GB", "TB"] as const

/** Human-readable size, e.g. 1536 -> "1.5 KB", 5 GiB -> "5 GB". */
export function formatBytes(bytes: number) {
  if (bytes <= 0) return "0 B"
  const unit = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    SIZE_UNITS.length - 1
  )
  const value = bytes / 1024 ** unit
  const digits = value >= 10 || unit === 0 ? 0 : 1
  // "5 GB" rather than "5.0 GB"
  return `${value.toFixed(digits).replace(/\.0$/, "")} ${SIZE_UNITS[unit]}`
}

const dateFormat = new Intl.DateTimeFormat("en", {
  day: "numeric",
  month: "short",
  year: "numeric",
})

/** e.g. "Nov 22, 2026". */
export function formatDate(value: string | number | Date) {
  return dateFormat.format(new Date(value))
}

/**
 * An amount sent by the API as text (e.g. "15.00", to avoid rounding) with its
 * currency: "15 RON", or "12.50 RON" when it has a fractional part.
 */
export function formatMoney(amount: string, currency = "RON") {
  const value = Number(amount)
  return `${value.toFixed(Number.isInteger(value) ? 0 : 2)} ${currency}`
}
