import { Coins } from "lucide-react"

import { EmptyState } from "@/components/empty-state"
import { Badge } from "@/components/ui/badge"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { formatDate } from "@/lib/format"
import { cn } from "@/lib/utils"

import { signedPoints } from "../labels"
import type { PointsActivity } from "../types"

/** Under a reward: when it ends, or that it does not. */
function rewardEnd(activity: PointsActivity) {
  if (activity.kind === "earned") return null
  return activity.expiresAt
    ? `Until ${formatDate(activity.expiresAt)}`
    : "Permanent"
}

/** The points the user earned and spent, newest first. */
export function PointsHistoryTable({
  activities,
}: {
  activities: PointsActivity[]
}) {
  if (activities.length === 0) {
    return (
      <div className="rounded-lg border bg-card">
        <EmptyState
          icon={<Coins aria-hidden="true" />}
          title="No points yet"
          description="Points you earn and spend will appear here."
        />
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <Table>
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead className="px-4">Date</TableHead>
            <TableHead>Activity</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="px-4 text-right">Points</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {activities.map((activity, index) => {
            const end = rewardEnd(activity)
            return (
              // The API sends no id; the time, the rule and the position are unique.
              <TableRow
                key={`${activity.createdAt}-${activity.ruleId}-${index}`}
              >
                <TableCell className="px-4 py-3 text-muted-foreground">
                  {formatDate(activity.createdAt)}
                </TableCell>
                <TableCell className="whitespace-normal">
                  <span className="font-medium">{activity.description}</span>
                  {end && (
                    <span className="block text-xs text-muted-foreground">
                      {end}
                    </span>
                  )}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      activity.kind === "earned" ? "secondary" : "outline"
                    }
                  >
                    {activity.kind === "earned" ? "Earned" : "Spent"}
                  </Badge>
                </TableCell>
                <TableCell
                  className={cn(
                    "px-4 text-right font-medium tabular-nums",
                    activity.kind === "spent" && "text-muted-foreground"
                  )}
                >
                  {signedPoints(activity.points)}
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
