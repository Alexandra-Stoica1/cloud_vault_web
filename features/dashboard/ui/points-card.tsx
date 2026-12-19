import { Coins, Flame } from "lucide-react"
import type { ReactNode } from "react"

import { TextLink } from "@/components/text-link"
import { daysLabel, pointsLabel } from "@/features/points/labels"
import type { PointsSummary } from "@/features/points/types"
import { routes } from "@/lib/routes"

function PointsStat({
  icon,
  label,
  value,
}: {
  icon: ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary [&_svg]:size-5">
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-sm text-muted-foreground">{label}</dt>
        <dd className="font-semibold">{value}</dd>
      </div>
    </div>
  )
}

/** The points balance and the login streak, with a link to the rewards. */
export function PointsCard({ summary }: { summary: PointsSummary }) {
  return (
    <section
      aria-labelledby="points-title"
      className="flex flex-col rounded-lg border bg-card p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 id="points-title" className="text-sm text-muted-foreground">
          Points
        </h2>
        <TextLink href={routes.points} className="text-sm">
          Rewards
        </TextLink>
      </div>
      <dl className="mt-4 grid flex-1 content-center gap-4">
        <PointsStat
          icon={<Coins aria-hidden="true" />}
          label="Balance"
          value={pointsLabel(summary.balance)}
        />
        <PointsStat
          icon={<Flame aria-hidden="true" />}
          label="Login streak"
          value={daysLabel(summary.currentStreak)}
        />
      </dl>
    </section>
  )
}
