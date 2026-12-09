"use client"

import { FormDialog } from "@/components/form-dialog"

import type { Folder } from "../types"
import { MoveFolderForm } from "./move-folder-form"

type MoveFolderDialogProps = {
  folder: Folder
  /** Every folder of the bucket, to list the destinations. */
  folders: Folder[]
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MoveFolderDialog({
  folder,
  folders,
  open,
  onOpenChange,
}: MoveFolderDialogProps) {
  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Move folder"
      description={`Choose where to move "${folder.name}" in this bucket.`}
    >
      {(form) => <MoveFolderForm folder={folder} folders={folders} {...form} />}
    </FormDialog>
  )
}
