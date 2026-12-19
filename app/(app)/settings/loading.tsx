import { PageHeader } from "@/components/page-header"
import { Skeleton } from "@/components/ui/skeleton"

/** Same layout as the settings page: the storage card and the account card. */
export default function SettingsLoading() {
  return (
    <>
      <PageHeader
        title="Settings"
        description="Choose how CloudVault handles your files and your account."
      />
      <div
        aria-busy="true"
        aria-label="Loading settings"
        className="max-w-3xl space-y-6"
      >
        <div className="rounded-lg border bg-card p-5 sm:p-6">
          <Skeleton className="h-5 w-20" />
          <div className="mt-5 flex items-start justify-between gap-6">
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-4 w-full max-w-xl" />
              <Skeleton className="h-4 w-3/4 max-w-md" />
            </div>
            <Skeleton className="h-4.5 w-8 rounded-full" />
          </div>
        </div>
        <div className="rounded-lg border border-destructive/30 bg-card p-5 sm:p-6">
          <Skeleton className="h-5 w-20" />
          <div className="mt-5 flex items-start justify-between gap-6">
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-4 w-full max-w-xl" />
            </div>
            <Skeleton className="h-8 w-28" />
          </div>
        </div>
      </div>
    </>
  )
}
