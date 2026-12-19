import { Skeleton } from "@/components/ui/skeleton"

/** Same layout as the home page: storage, points and the recent buckets. */
export default function HomeLoading() {
  return (
    <div aria-busy="true" aria-label="Loading your account">
      <div className="mb-8 space-y-2">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
      <div className="space-y-8">
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-4 rounded-lg border bg-card p-5 sm:p-6 lg:col-span-2">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-6 w-32" />
            <Skeleton className="mt-6 h-4 w-full" />
            <Skeleton className="h-2 w-full" />
            <Skeleton className="h-4 w-48" />
          </div>
          <div className="space-y-4 rounded-lg border bg-card p-5 sm:p-6">
            <Skeleton className="h-4 w-16" />
            {Array.from({ length: 2 }, (_, index) => (
              <div key={index} className="flex items-center gap-3">
                <Skeleton className="size-10 rounded-lg" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <Skeleton className="mb-3 h-5 w-32" />
          <div className="divide-y rounded-lg border bg-card">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="flex items-center gap-3 px-4 py-3">
                <Skeleton className="size-8 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-3 w-32" />
                </div>
                <Skeleton className="h-5 w-16" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
