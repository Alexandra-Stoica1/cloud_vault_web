import { Skeleton } from "@/components/ui/skeleton"
import { FolderBrowserSkeleton } from "@/features/folders/ui/folder-browser-skeleton"

export default function BucketLoading() {
  return (
    <div aria-busy="true" aria-label="Loading bucket">
      <Skeleton className="mb-3 h-4 w-20" />
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Skeleton className="h-8 w-64" />
          <Skeleton className="mt-2 h-5 w-72 max-w-full" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="size-10" />
        </div>
      </div>
      <FolderBrowserSkeleton />
    </div>
  )
}
