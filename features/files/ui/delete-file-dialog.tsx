"use client"

import { ConfirmDialog } from "@/components/confirm-dialog"

import { deleteFileAction } from "../actions"
import type { FileItem } from "../types"
import { invalidateFiles } from "./files-store"

type DeleteFileDialogProps = {
  file: FileItem
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** Confirms the delete; the file's content is removed from the storage too. */
export function DeleteFileDialog({
  file,
  open,
  onOpenChange,
}: DeleteFileDialogProps) {
  const confirm = async () => {
    const result = await deleteFileAction(file)
    if (!result.message) invalidateFiles(file.bucketId)
    return result
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Delete this file?"
      description={`"${file.filename}" will be permanently removed.`}
      confirmLabel="Delete file"
      onConfirm={confirm}
    />
  )
}
