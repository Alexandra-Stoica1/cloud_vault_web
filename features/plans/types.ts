/** A plan the user can be on (a tier in the API). */
export type Plan = {
  id: string
  /** "free", "standard" or "premium". */
  type: string
  /** Price of 30 days in RON, as text, e.g. "15.00". "0.00" for the free plan. */
  priceRon: string
  storageLimitBytes: number
  maxFileSizeBytes: number
  /** null means unlimited. */
  maxSharedBuckets: number | null
}

/** The active subscription of a paid plan. It is not renewed automatically. */
export type Subscription = {
  id: string
  startedAt: string
  expiresAt: string
}

/** The signed-in user's plan and how much of it is used. */
export type CurrentPlan = {
  plan: Plan
  /** null on the free plan. */
  subscription: Subscription | null
  /** Storage used in personal buckets, the part that counts toward the limit. */
  usedBytes: number
  sharedBuckets: number
  /** The plan's storage plus the storage bought with points that did not expire. */
  storageLimitBytes: number
  /** The plan's shared buckets plus those bought with points; null means unlimited. */
  sharedBucketLimit: number | null
}
