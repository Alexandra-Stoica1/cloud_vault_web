import { formatBytes, formatDate } from "@/lib/format"

import { membersLabel, ownerLabel } from "../labels"
import type { Bucket } from "../types"
import { BucketAccessBadge } from "./bucket-access-badge"

type BucketSummaryProps = {
  bucket: Bucket
  currentUserId: string
}

/** One line under the bucket title: access, size, members, owner and the last change. */
export function BucketSummary({ bucket, currentUserId }: BucketSummaryProps) {
  const isOwner = bucket.owner.id === currentUserId
  const facts = [
    formatBytes(bucket.usedBytes),
    membersLabel(bucket),
    ...(isOwner ? [] : [`Owner: ${ownerLabel(bucket, currentUserId)}`]),
    `Updated ${formatDate(bucket.updatedAt)}`,
  ]

  return (
    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <BucketAccessBadge bucket={bucket} currentUserId={currentUserId} />
      <span>{facts.join(" · ")}</span>
    </span>
  )
}
