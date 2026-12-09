"use client"

import { Info, MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import type { Bucket } from "../types"
import { BucketDetailsSheet } from "./bucket-details-sheet"
import { useBucketDialogs } from "./use-bucket-dialogs"

type BucketPageMenuProps = {
  bucket: Bucket
  currentUserId: string
}

/** The "…" menu of the bucket page: details for everyone, edit and delete for the owner. */
export function BucketPageMenu({ bucket, currentUserId }: BucketPageMenuProps) {
  const [detailsOpen, setDetailsOpen] = useState(false)
  const { openEdit, openDelete, dialogs } = useBucketDialogs(bucket)
  const isOwner = bucket.owner.id === currentUserId

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              size="icon"
              className="size-10"
              aria-label="Bucket actions"
            />
          }
        >
          <MoreHorizontal aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem onClick={() => setDetailsOpen(true)}>
            <Info aria-hidden="true" />
            Details
          </DropdownMenuItem>
          {isOwner && (
            <>
              <DropdownMenuItem onClick={openEdit}>
                <Pencil aria-hidden="true" />
                Edit bucket
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onClick={openDelete}>
                <Trash2 aria-hidden="true" />
                Delete bucket
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      <BucketDetailsSheet
        bucket={bucket}
        currentUserId={currentUserId}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />
      {isOwner && dialogs}
    </>
  )
}
