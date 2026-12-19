import type { Metadata } from "next"

import { PageHeader } from "@/components/page-header"
import { TextLink } from "@/components/text-link"
import { requireUser } from "@/features/auth/server/session"
import { getBuckets } from "@/features/buckets/server/queries"
import { PointsCard } from "@/features/dashboard/ui/points-card"
import { RecentBuckets } from "@/features/dashboard/ui/recent-buckets"
import { StorageCard } from "@/features/dashboard/ui/storage-card"
import { getCurrentPlan } from "@/features/plans/server/queries"
import { getPointsSummary } from "@/features/points/server/queries"
import { formatDate } from "@/lib/format"
import { routes } from "@/lib/routes"

export const metadata: Metadata = { title: "Home" }

export default async function HomePage() {
  const [user, current, points, buckets] = await Promise.all([
    requireUser(),
    getCurrentPlan(),
    getPointsSummary(),
    getBuckets(),
  ])

  return (
    <>
      <PageHeader
        title={`Welcome, ${user.username}`}
        description={`Your storage, points and buckets. Member since ${formatDate(user.createdAt)}.`}
      />
      <div className="space-y-8">
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <StorageCard current={current} />
          </div>
          <PointsCard summary={points} />
        </div>
        <section aria-labelledby="recent-buckets-title">
          <div className="mb-3 flex items-baseline justify-between gap-4">
            <h2 id="recent-buckets-title" className="text-base font-semibold">
              Recent buckets
            </h2>
            {buckets.length > 0 && (
              <TextLink href={routes.buckets} className="text-sm">
                All buckets
              </TextLink>
            )}
          </div>
          <RecentBuckets buckets={buckets} currentUserId={user.id} />
        </section>
      </div>
    </>
  )
}
