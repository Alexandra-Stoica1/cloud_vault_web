const numberFormat = new Intl.NumberFormat("en")

/** The login streak that earns a bonus, as in the API (every 7 days in a row). */
export const STREAK_BONUS_DAYS = 7

/** "1 point", "1,250 points". */
export function pointsLabel(points: number) {
  return `${numberFormat.format(points)} ${Math.abs(points) === 1 ? "point" : "points"}`
}

/** "+5" or "−100", for the history. */
export function signedPoints(points: number) {
  return points < 0
    ? `−${numberFormat.format(-points)}`
    : `+${numberFormat.format(points)}`
}

/** "1 day", "7 days". */
export function daysLabel(days: number) {
  return `${days} ${days === 1 ? "day" : "days"}`
}

/** How long a reward lasts: "7 days" or "Permanent". */
export function durationLabel(days: number | null) {
  return days === null ? "Permanent" : daysLabel(days)
}

/** The same, inside a sentence: "for 7 days" or "for good". */
export function durationPhrase(days: number | null) {
  return days === null ? "for good" : `for ${daysLabel(days)}`
}

/** Sign-ins in a row still needed for the next streak bonus. */
export function daysToStreakBonus(currentStreak: number) {
  return STREAK_BONUS_DAYS - (currentStreak % STREAK_BONUS_DAYS)
}
