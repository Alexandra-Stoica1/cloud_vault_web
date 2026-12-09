"use client"

import { FormDialog } from "@/components/form-dialog"

import type { Bucket } from "../types"
import { BucketForm } from "./bucket-form"

type BucketFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** The bucket to edit; without it the dialog creates a new bucket. */
  bucket?: Bucket
}

/** Create or edit dialog with the bucket form. */
export function BucketFormDialog({
  open,
  onOpenChange,
  bucket,
}: BucketFormDialogProps) {
  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={bucket ? "Edit bucket" : "Create a bucket"}
      description="Buckets keep related files and folders together."
    >
      {(form) => <BucketForm bucket={bucket} {...form} />}
    </FormDialog>
  )
}
