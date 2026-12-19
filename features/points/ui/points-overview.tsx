import { Coins, Flame } from "lucide-react"
import type { ReactNode } from "react"

import {
    STREAK_BONUS_DAYS,
    daysLabel,
    daysToStreakBonus,
    pointsLabel,
} from "../labels"
import type { PointsSummary } from "../types"

type OverviewCardProps = {
  id: string
  icon: ReactNode
  label: string
  value: string
  note: string
}

function OverviewCard({ id, icon, label, value, note }: OverviewCardProps) {
  return (
    <section
      aria-labelledby={id}
      className="flex items-center gap-4 rounded-lg border bg-card p-5 sm:p-6"
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary [&_svg]:size-6">
        {icon}
      </span>
      <div className="min-w-0">
        <h2 id={id} className="text-sm text-muted-foreground">
          {label}
        </h2>
        <p className="mt-1 text-2xl font-semibold tracking-[-0.02em]">
          {value}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{note}</p>
      </div>
    </section>
  )
}

/** The balance and the login streak, at the top of the points page. */
export function PointsOverview({ summary }: { summary: PointsSummary }) {
  const toBonus = daysToStreakBonus(summary.currentStreak)

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <OverviewCard
        id="points-balance-title"
        icon={<Coins aria-hidden="true" />}
        label="Available balance"
        value={pointsLabel(summary.balance)}
        note="Spend them on the rewards below."
      />
      <OverviewCard
        id="login-streak-title"
        icon={<Flame aria-hidden="true" />}
        label="Login streak"
        value={daysLabel(summary.currentStreak)}
        note={`Best: ${daysLabel(summary.longestStreak)} · ${daysLabel(toBonus)} to the ${STREAK_BONUS_DAYS}-day bonus`}
      />
    </div>
  )
}
