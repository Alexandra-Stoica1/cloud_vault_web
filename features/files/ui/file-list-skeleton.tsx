import { Skeleton } from "@/components/ui/skeleton"

/** Placeholder rows while the files of the open folder load. */
export function FileListSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading files" className="divide-y">
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="flex items-center gap-3 px-4 py-3">
          <Skeleton className="size-8 rounded-lg" />
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="hidden h-4 w-16 sm:block" />
          <Skeleton className="hidden h-4 w-24 lg:block" />
        </div>
      ))}
    </div>
  )
}
