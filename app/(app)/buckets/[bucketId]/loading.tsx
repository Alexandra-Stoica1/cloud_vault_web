import { ArrowLeft } from "lucide-react"

import { TextLink } from "@/components/text-link"
import { Skeleton } from "@/components/ui/skeleton"
import { FolderBrowserSkeleton } from "@/features/folders/ui/folder-browser-skeleton"
import { routes } from "@/lib/routes"

/** Same layout as the bucket page: the back link is real, the bucket data are placeholders. */
export default function BucketLoading() {
  return (
    <div aria-busy="true" aria-label="Loading bucket">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="mb-2">
            <TextLink
              href={routes.buckets}
              className="inline-flex items-center gap-1 text-sm"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Buckets
            </TextLink>
          </div>
          <Skeleton className="h-8 w-56" />
          <Skeleton className="mt-2 h-4 w-72 max-w-full" />
        </div>
        <div className="flex shrink-0 gap-2">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="size-10" />
        </div>
      </header>
      <FolderBrowserSkeleton />
    </div>
  )
}
