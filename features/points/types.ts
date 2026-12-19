/** The signed-in user's points and login streak. */
export type PointsSummary = {
  balance: number
  /** Days in a row with a sign-in. */
  currentStreak: number
  longestStreak: number
  /** null before the first sign-in. */
  lastLoginDate: string | null
}

/** One change of the balance: points earned (a bonus) or spent (a reward). */
export type PointsActivity = {
  kind: "earned" | "spent"
  /** The bonus rule or the reward, e.g. "daily_login" or "storage_5gb". */
  ruleId: string
  description: string
  /** Negative when spent. */
  points: number
  createdAt: string
  /** When a reward ends; null for a permanent reward or for earned points. */
  expiresAt: string | null
}

/** A reward that can be bought with points. */
export type Reward = {
  id: string
  /** e.g. "Temporary +5 GB". */
  name: string
  /** e.g. "5 GB more storage". */
  benefit: string
  costPoints: number
  /** null means permanent. */
  durationDays: number | null
  /** False for the rewards the API does not apply yet. */
  available: boolean
}

/** A reward the user bought. */
export type Redemption = {
  id: string
  rewardId: string
  pointsSpent: number
  createdAt: string
  /** null means permanent. */
  expiresAt: string | null
  /** The balance after the redemption. */
  balance: number
}
