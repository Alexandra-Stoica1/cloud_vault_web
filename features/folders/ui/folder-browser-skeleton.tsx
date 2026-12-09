import { Skeleton } from "@/components/ui/skeleton"

/** Placeholder of the folder browser, with the same cards and columns as the real one. */
export function FolderBrowserSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div aria-busy="true" aria-label="Loading folders">
      <Skeleton className="mb-3 h-5 w-40" />
      <div className="grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)]">
        <div className="h-fit rounded-lg border bg-card p-3">
          <p className="mb-2 px-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
            Folders
          </p>
          <div className="space-y-1">
            {Array.from({ length: rows }, (_, index) => (
              <div key={index} className="flex h-9 items-center gap-2 px-2">
                <Skeleton className="size-4" />
                <Skeleton className="h-4 flex-1" />
              </div>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-lg border bg-card">
          <div className="flex h-10 items-center gap-4 border-b bg-muted px-4 text-sm font-medium">
            <span className="flex-1">Name</span>
            <span className="hidden w-24 sm:block">Created</span>
            <span className="w-8" />
          </div>
          <div className="divide-y">
            {Array.from({ length: rows }, (_, index) => (
              <div key={index} className="flex items-center gap-4 px-4 py-3">
                <div className="flex flex-1 items-center gap-3">
                  <Skeleton className="size-8 rounded-lg" />
                  <Skeleton className="h-4 w-full max-w-48" />
                </div>
                <Skeleton className="hidden h-4 w-24 sm:block" />
                <Skeleton className="size-8" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
