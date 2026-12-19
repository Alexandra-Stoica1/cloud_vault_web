import { PageHeader } from "@/components/page-header"
import { Skeleton } from "@/components/ui/skeleton"

/** Same layout as the points page: the balance and streak, the rewards and the history. */
export default function PointsLoading() {
  return (
    <>
      <PageHeader
        title="Points"
        description="Earn points as you use CloudVault and spend them on more storage or shared buckets."
      />
      <div aria-busy="true" aria-label="Loading points" className="space-y-8">
        <div className="grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 2 }, (_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 rounded-lg border bg-card p-5 sm:p-6"
            >
              <Skeleton className="size-12 rounded-lg" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-7 w-32" />
                <Skeleton className="h-4 w-48" />
              </div>
            </div>
          ))}
        </div>
        <div>
          <Skeleton className="mb-3 h-5 w-20" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="rounded-lg border bg-card p-5">
                <div className="flex items-start justify-between gap-4">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-5 w-20" />
                </div>
                <Skeleton className="mt-2 h-4 w-40" />
                <Skeleton className="mt-4 h-8 w-full" />
              </div>
            ))}
          </div>
        </div>
        <div>
          <Skeleton className="mb-3 h-5 w-20" />
          <div className="divide-y rounded-lg border bg-card">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="flex items-center gap-4 px-4 py-4">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 flex-1" />
                <Skeleton className="h-5 w-14" />
                <Skeleton className="h-4 w-10" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
