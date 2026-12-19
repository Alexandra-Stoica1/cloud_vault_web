import { Folder } from "lucide-react"
import Link from "next/link"

import { EmptyState } from "@/components/empty-state"
import { TextLink } from "@/components/text-link"
import type { Bucket } from "@/features/buckets/types"
import { BucketAccessBadge } from "@/features/buckets/ui/bucket-access-badge"
import { formatBytes, formatDate } from "@/lib/format"
import { routes } from "@/lib/routes"

/** How many buckets the home page lists. */
const RECENT_BUCKETS = 5

type RecentBucketsProps = {
  buckets: Bucket[]
  currentUserId: string
}

/** The buckets changed last, newest first, each linking to its page. */
export function RecentBuckets({ buckets, currentUserId }: RecentBucketsProps) {
  const recent = buckets
    .toSorted((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, RECENT_BUCKETS)

  if (recent.length === 0) {
    return (
      <div className="rounded-lg border bg-card">
        <EmptyState
          icon={<Folder aria-hidden="true" />}
          title="No buckets yet"
          description="Create a bucket to start uploading files."
          action={<TextLink href={routes.buckets}>Go to buckets</TextLink>}
        />
      </div>
    )
  }

  return (
    <ul className="divide-y rounded-lg border bg-card">
      {recent.map((bucket) => (
        <li key={bucket.id}>
          <Link
            href={routes.bucket(bucket.id)}
            className="flex items-center gap-3 px-4 py-3 outline-none hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
              <Folder aria-hidden="true" className="size-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">
                {bucket.name}
              </span>
              <span className="block text-xs text-muted-foreground">
                {formatBytes(bucket.usedBytes)} · updated{" "}
                {formatDate(bucket.updatedAt)}
              </span>
            </span>
            <BucketAccessBadge bucket={bucket} currentUserId={currentUserId} />
          </Link>
        </li>
      ))}
    </ul>
  )
}
