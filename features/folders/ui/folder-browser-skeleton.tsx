import { Skeleton } from "@/components/ui/skeleton"

/** Placeholder of the folder browser while the bucket page loads. */
export function FolderBrowserSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div aria-busy="true" aria-label="Loading folders" className="mt-8">
      <Skeleton className="mb-2 h-6 w-28" />
      <Skeleton className="mb-3 h-4 w-48" />
      <div className="grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)]">
        <Skeleton className="h-48" />
        <div className="divide-y rounded-lg border bg-card">
          {Array.from({ length: rows }, (_, index) => (
            <div key={index} className="flex items-center gap-4 px-4 py-4">
              <Skeleton className="size-8" />
              <Skeleton className="h-4 flex-1" />
              <Skeleton className="hidden h-4 w-20 sm:block" />
              <Skeleton className="size-6" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
