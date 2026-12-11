import { PageHeader } from "@/components/page-header"
import { Skeleton } from "@/components/ui/skeleton"

/** Same layout as the plans page: the current plan, three plan cards and the payments. */
export default function PlansLoading() {
  return (
    <>
      <PageHeader
        title="Plans"
        description="Choose the storage and sharing limits that fit your work."
      />
      <div aria-busy="true" aria-label="Loading plans" className="space-y-8">
        <div className="rounded-lg border bg-card p-5 sm:p-6">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="mt-2 h-6 w-32" />
          <Skeleton className="mt-6 h-2 w-full" />
          <Skeleton className="mt-4 h-4 w-48" />
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="rounded-lg border bg-card p-6">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="mt-5 h-8 w-32" />
              <div className="mt-6 space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-4/6" />
              </div>
              <Skeleton className="mt-8 h-9 w-full" />
            </div>
          ))}
        </div>
        <div>
          <Skeleton className="mb-3 h-5 w-36" />
          <div className="divide-y rounded-lg border bg-card">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="flex items-center gap-4 px-4 py-4">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 flex-1" />
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-5 w-14" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
