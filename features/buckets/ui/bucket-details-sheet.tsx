"use client"

import type { DetailItem } from "@/components/detail-grid"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { formatBytes, formatDate } from "@/lib/format"

import { membersLabel, ownerLabel } from "../labels"
import type { Bucket } from "../types"
import { BucketAccessBadge } from "./bucket-access-badge"

type BucketDetailsSheetProps = {
  bucket: Bucket
  currentUserId: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** Side panel with everything about the bucket, opened from the bucket menu. */
export function BucketDetailsSheet({
  bucket,
  currentUserId,
  open,
  onOpenChange,
}: BucketDetailsSheetProps) {
  const details: DetailItem[] = [
    {
      label: "Access",
      value: (
        <BucketAccessBadge bucket={bucket} currentUserId={currentUserId} />
      ),
    },
    { label: "Size", value: formatBytes(bucket.usedBytes) },
    { label: "Owner", value: ownerLabel(bucket, currentUserId) },
    { label: "Members", value: membersLabel(bucket) },
    { label: "Created", value: formatDate(bucket.createdAt) },
    { label: "Last updated", value: formatDate(bucket.updatedAt) },
  ]

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader className="pr-12">
          <SheetTitle className="break-words">{bucket.name}</SheetTitle>
          <SheetDescription>
            {bucket.description ?? "No description."}
          </SheetDescription>
        </SheetHeader>
        <dl className="mx-4 divide-y border-y">
          {details.map(({ label, value }) => (
            <div
              key={label}
              className="flex items-center justify-between gap-4 py-3"
            >
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="min-w-0 truncate text-right font-medium">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </SheetContent>
    </Sheet>
  )
}
